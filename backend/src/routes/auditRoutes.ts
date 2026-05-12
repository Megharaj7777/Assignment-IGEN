import express from "express";
import prisma from "../config/prisma";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.use(authMiddleware);

router.get("/:taskId", async (req, res) => {
  const logs = await prisma.auditLog.findMany({
    where: {
      taskId: req.params.taskId
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  res.json(logs);
});

export default router;