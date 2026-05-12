import { useEffect, useState } from "react";
import api from "../api/axios";
import socket from "../api/socket";
import { useAuth } from "../context/AuthContext";
import { formatDistanceToNow } from "date-fns";

type Task = {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  reviewerComment?: string;
};

type Notification = {
  id: string;
  message: string;
  createdAt: string;
};

function EmployeeDashboard() {
  const { logout } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchNotifications();

    const refreshTasks = async () => {
      await fetchTasks();
    };

    const refreshNotifications = async () => {
      await fetchNotifications();
    };

    socket.on("taskCreated", refreshTasks);
    socket.on("taskSubmitted", refreshTasks);
    socket.on("taskApproved", refreshTasks);
    socket.on("taskRejected", refreshTasks);
    socket.on("notificationUpdated", refreshNotifications);

    return () => {
      socket.off("taskCreated", refreshTasks);
      socket.off("taskSubmitted", refreshTasks);
      socket.off("taskApproved", refreshTasks);
      socket.off("taskRejected", refreshTasks);
      socket.off("notificationUpdated", refreshNotifications);
    };
  }, []);

  const createTask = async () => {
    try {
      if (!title || !description) {
        alert("Please fill all fields");
        return;
      }

      await api.post("/tasks", { title, description });

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const submitTask = async (id: string) => {
    try {
      await api.post(`/tasks/${id}/submit`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      await api.delete(`/notifications/${id}`);
      fetchNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Employee Dashboard</h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* NOTIFICATIONS */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Notifications</h2>

        <div className="space-y-2">
          {notifications.length === 0 && <p>No notifications</p>}

          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="bg-yellow-100 p-3 rounded shadow flex justify-between items-start"
            >
              <div>
                <div>{notification.message}</div>

                <div className="text-sm text-gray-600 mt-1">
                  {formatDistanceToNow(
                    new Date(notification.createdAt),
                    { addSuffix: true }
                  )}
                </div>
              </div>

              <button
                onClick={() => deleteNotification(notification.id)}
                className="text-red-500 text-xl font-bold"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CREATE TASK */}
      <div className="bg-white p-5 rounded shadow mb-6">
        <h2 className="text-xl mb-4 font-bold">Create Task</h2>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-3 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={createTask}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Create Task
        </button>
      </div>

      {/* TASKS */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white p-5 rounded shadow">
            <h2 className="text-xl font-bold">{task.title}</h2>

            <p className="mt-2">{task.description}</p>

            <p className="text-sm text-gray-500 mt-2">
              {formatDistanceToNow(new Date(task.createdAt), {
                addSuffix: true
              })}
            </p>

            <p className="mt-3">
              Status:
              <span className="font-bold ml-2">{task.status}</span>
            </p>

            {/* ✅ REJECTION COMMENT ADDED HERE */}
            {task.status === "REJECTED" && task.reviewerComment && (
              <div className="mt-3 p-3 bg-red-100 border border-red-300 rounded">
                <p className="font-semibold text-red-700">
                  Rejection Comment:
                </p>
                <p className="text-red-600">
                  {task.reviewerComment}
                </p>
              </div>
            )}

            {task.status === "DRAFT" && (
              <button
                onClick={() => submitTask(task.id)}
                className="bg-blue-500 text-white px-4 py-2 mt-4 rounded"
              >
                Submit For Review
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeDashboard;