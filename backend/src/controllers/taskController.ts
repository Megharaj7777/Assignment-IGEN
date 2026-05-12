import { Request, Response } from "express";
import prisma from "../config/prisma";
import { io } from "../server";

const allowedTransitions: any = {
  DRAFT: ["IN_REVIEW"],
  IN_REVIEW: ["APPROVED", "REJECTED"],
  REJECTED: ["DRAFT"]
};

export const createTask = async (
  req: Request,
  res: Response
) => {
  try {
    const { title, description } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        createdById: req.user!.id
      }
    });

    await prisma.auditLog.create({
      data: {
        taskId: task.id,
        toStatus: "DRAFT",
        action: "Task Created",
        changedById: req.user!.id
      }
    });

    io.emit("taskCreated");

    res.status(201).json(task);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
      error
    });
  }
};

export const getTasks = async (
  req: Request,
  res: Response
) => {
  try {
    let tasks;

    if (req.user?.role === "MANAGER") {
      tasks = await prisma.task.findMany({
        include: {
          createdBy: true
        },
        orderBy: {
          createdAt: "desc"
        }
      });
    } else {
      tasks = await prisma.task.findMany({
        where: {
          createdById: req.user!.id
        },
        orderBy: {
          createdAt: "desc"
        }
      });
    }

    res.json(tasks);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
      error
    });
  }
};

export const submitTask = async (
  req: Request,
  res: Response
) => {
  try {
    const task = await prisma.task.findUnique({
      where: {
        id: req.params.id
      }
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    if (
      !allowedTransitions[task.status]?.includes(
        "IN_REVIEW"
      )
    ) {
      return res.status(400).json({
        message: "Invalid workflow transition"
      });
    }

    const updatedTask = await prisma.task.update({
      where: {
        id: task.id
      },
      data: {
        status: "IN_REVIEW"
      }
    });

    await prisma.auditLog.create({
      data: {
        taskId: task.id,
        fromStatus: task.status,
        toStatus: "IN_REVIEW",
        action: "Task Submitted",
        changedById: req.user!.id
      }
    });

    io.emit("taskSubmitted");

    res.json(updatedTask);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
      error
    });
  }
};

export const approveTask = async (
  req: Request,
  res: Response
) => {
  try {
    const task = await prisma.task.findUnique({
      where: {
        id: req.params.id
      }
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    if (
      !allowedTransitions[task.status]?.includes(
        "APPROVED"
      )
    ) {
      return res.status(400).json({
        message: "Invalid workflow transition"
      });
    }

    const updatedTask = await prisma.task.update({
      where: {
        id: task.id
      },
      data: {
        status: "APPROVED"
      }
    });

    await prisma.auditLog.create({
      data: {
        taskId: task.id,
        fromStatus: task.status,
        toStatus: "APPROVED",
        action: "Task Approved",
        changedById: req.user!.id
      }
    });

    await prisma.notification.create({
      data: {
        userId: task.createdById,
        message: `Your task "${task.title}" was approved`
      }
    });

    io.emit("taskApproved");

    io.emit("notificationUpdated", {
      userId: task.createdById
    });

    res.json(updatedTask);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
      error
    });
  }
};

export const rejectTask = async (
  req: Request,
  res: Response
) => {
  try {
    const { comment } = req.body;

    const task = await prisma.task.findUnique({
      where: {
        id: req.params.id
      }
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    if (
      !allowedTransitions[task.status]?.includes(
        "REJECTED"
      )
    ) {
      return res.status(400).json({
        message: "Invalid workflow transition"
      });
    }

    const updatedTask = await prisma.task.update({
      where: {
        id: task.id
      },
      data: {
        status: "REJECTED",
        reviewerComment: comment
      }
    });

    await prisma.auditLog.create({
      data: {
        taskId: task.id,
        fromStatus: task.status,
        toStatus: "REJECTED",
        action: "Task Rejected",
        comment,
        changedById: req.user!.id
      }
    });

    await prisma.notification.create({
      data: {
        userId: task.createdById,
        message: `Your task "${task.title}" was rejected`
      }
    });

    io.emit("taskRejected");

    io.emit("notificationUpdated", {
      userId: task.createdById
    });

    res.json(updatedTask);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
      error
    });
  }
};