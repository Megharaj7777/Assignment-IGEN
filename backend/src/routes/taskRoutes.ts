import express from "express";
import {
  createTask,
  getTasks,
  submitTask,
  approveTask,
  rejectTask
} from "../controllers/taskController";

import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";

const router = express.Router();

router.use(authMiddleware);

router.post(
  "/",
  roleMiddleware(["EMPLOYEE"]),
  createTask
);

router.get("/", getTasks);

router.post(
  "/:id/submit",
  roleMiddleware(["EMPLOYEE"]),
  submitTask
);

router.post(
  "/:id/approve",
  roleMiddleware(["MANAGER"]),
  approveTask
);

router.post(
  "/:id/reject",
  roleMiddleware(["MANAGER"]),
  rejectTask
);

export default router;