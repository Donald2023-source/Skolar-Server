import { Router } from "express";
import {
  authenticateToken,
  requireRole,
} from "../../middleware/authMiddleware";
import studentController from "./student.controller";

const router = Router();

router.use(authenticateToken);

router.post(
  "/bulk",
  requireRole("ORGANIZATION", "TEACHER"),
  studentController.addManyStudents,
);
router.post(
  "/",
  requireRole("ORGANIZATION", "TEACHER"),
  studentController.createStudent,
);
router.get(
  "/",
  requireRole("ORGANIZATION", "TEACHER"),
  studentController.getAllStudents,
);
router.get(
  "/:studentId",
  requireRole("ORGANIZATION", "TEACHER"),
  studentController.getStudentById,
);
router.delete(
  "/:studentId",
  requireRole("ORGANIZATION", "TEACHER"),
  studentController.deleteStudent,
);

export default router;
