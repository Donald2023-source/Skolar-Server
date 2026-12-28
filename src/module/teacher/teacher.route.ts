import { Router } from "express";

import teacherController from "./teacher.controller";
import { authenticateToken, requireRole } from "../../middleware/authMiddleware";

const router = Router();

router.post(
  "/create",
  authenticateToken,
  requireRole("ORGANIZATION"),
  teacherController.createTeacher,
);

router.get(
  "/all",
  authenticateToken,
  requireRole("ORGANIZATION"),
  teacherController.getAllTeachers,
);

router.get(
  "/:teacherId",
  authenticateToken,
  requireRole("ORGANIZATION"),
  teacherController.getTeacherById,
);

router.delete(
  "/:teacherId",
  authenticateToken,
  requireRole("ORGANIZATION"),
  teacherController.deleteTeacher,
);

router.post(
  "/add-many",
  authenticateToken,
  requireRole("ORGANIZATION"),
  teacherController.addManyTeachers,
);

export default router;
