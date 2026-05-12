import { useEffect, useState } from "react";
import api from "../api/axios";
import socket from "../api/socket";
import { useAuth } from "../context/AuthContext";

type Task = {
  id: string;
  title: string;
  description: string;
  status: string;
};

function ManagerDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { logout } = useAuth();

  const fetchTasks = async () => {
    const res = await api.get("/tasks");

    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();

    socket.on("taskSubmitted", fetchTasks);
    socket.on("taskApproved", fetchTasks);
    socket.on("taskRejected", fetchTasks);

    return () => {
      socket.off("taskSubmitted");
      socket.off("taskApproved");
      socket.off("taskRejected");
    };
  }, []);

  const approveTask = async (id: string) => {
    await api.post(`/tasks/${id}/approve`);

    fetchTasks();
  };

  const rejectTask = async (id: string) => {
    const comment = prompt("Rejection comment");

    await api.post(`/tasks/${id}/reject`, {
      comment
    });

    fetchTasks();
  };

  return (
    <div className="p-10">
<div className="flex justify-between items-center mb-6">
  <h1 className="text-3xl font-bold">
    Manager Dashboard
  </h1>

  <button
    onClick={logout}
    className="bg-red-500 text-white px-4 py-2 rounded"
  >
    Logout
  </button>
</div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-5 rounded shadow"
          >
            <h2 className="text-xl font-bold">
              {task.title}
            </h2>

            <p>{task.description}</p>

            <p className="mt-2">
              Status:
              <span className="font-bold ml-2">
                {task.status}
              </span>
            </p>

            {task.status === "IN_REVIEW" && (
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() =>
                    approveTask(task.id)
                  }
                  className="bg-green-500 text-white px-4 py-2"
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    rejectTask(task.id)
                  }
                  className="bg-red-500 text-white px-4 py-2"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManagerDashboard;