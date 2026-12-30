import { Router } from "express";
import classController from "./class.controller";

const router = Router();

router.post("/create", classController.createSchoolClass);

export default router;
