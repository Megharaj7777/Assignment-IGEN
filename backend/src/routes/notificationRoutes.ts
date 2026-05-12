import express from "express";
import prisma from "../config/prisma";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  const notifications =
    await prisma.notification.findMany({
      where: {
        userId: req.user!.id
      },
      orderBy: {
        createdAt: "desc"
      }
    });

  res.json(notifications);
});

router.delete("/:id", async (req, res) => {
  await prisma.notification.delete({
    where: {
      id: req.params.id
    }
  });

  res.json({
    message: "Notification deleted"
  });
});

export default router;