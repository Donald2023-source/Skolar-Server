import { Router } from "express";
import authController from "./auth.controller";
import {
  authenticateToken,
  requireRole,
} from "../../middleware/authMiddleware";
const router = Router();

router.post("/organization/registeration", authController.registerOrganization);
router.post("/organization/login", authController.loginOrganization);
router.post("/organization/forgot-password", authController.forgotPassword);
router.post("/organization/reset-password", authController.resetPassword);
router.post("/organization/logout", authController.logout);
router.post("/teacher-login", authController.loginTeacher);
router.get(
  "/organization/me",
  authenticateToken,
  requireRole("ORGANIZATION"),
  authController.getOrganization,
);

export default router;
