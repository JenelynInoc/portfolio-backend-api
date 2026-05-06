import { Router } from "express";
import authRoutes from "@/routes/auth.routes";
import taskRoutes from "@/routes/task.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/task", taskRoutes);

export default router;

