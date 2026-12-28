import { Router } from "express";
import {
  authenticateToken,
  requireRole,
} from "../../middleware/authMiddleware";
import organizationController from "./organization.controller";

const router = Router();

router.use(authenticateToken);
router.use(requireRole("ORGANIZATION"));

router.get(
  "/organization/me",
  organizationController.getOrganization,
);

export default router;
