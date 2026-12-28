import type { Request, Response } from "express";
import { addTeacherSchema } from "./teacher.schema";
import teacherService from "./teacher.service";
type teacherServiceType = typeof teacherService;

class TeacherController {
  constructor(private teacherService: teacherServiceType) {}

  createTeacher = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = addTeacherSchema.parse(req.body);

      const organizationId = String(req.user!.organizationId);

      const teacher = await this.teacherService.createTeacher(
        data,
        organizationId,
      );

      res.status(201).json({
        success: true,
        message: "Teacher created successfully.",
        data: teacher,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to create teacher",
      });
    }
  };

  getAllTeachers = async (req: Request, res: Response): Promise<void> => {
    try {
      const organizationId = req.user!.organizationId;

      if (!organizationId) {
        res.status(400).json({
          success: false,
          message: "Organization ID is required",
        });
        return;
      }

      const teachers = await this.teacherService.getAllTeachers(organizationId);
      res.status(200).json({
        success: true,
        message: "Teachers retrieved successfully.",
        data: teachers,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to retrieve teachers",
      });
    }
  };

  getTeacherById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { teacherId } = req.params;
      const organizationId = String(req.user!.organizationId);

      if (!organizationId) {
        res.status(400).json({
          success: false,
          message: "Organization ID is required",
        });
        return;
      }

      const teacher = await this.teacherService.getTeacherById(
        teacherId,
        organizationId,
      );
      res.status(200).json({
        success: true,
        message: "Teacher retrieved successfully.",
        data: teacher,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to retrieve teacher",
      });
    }
  };

  deleteTeacher = async (req: Request, res: Response): Promise<void> => {
    try {
      const { teacherId } = req.params;
      const organizationId = String(req.user!.organizationId);

      if (!organizationId) {
        res.status(400).json({
          success: false,
          message: "Organization ID is required",
        });
        return;
      }
      const deletedTeacher = await this.teacherService.deleteTeacher(
        teacherId,
        organizationId,
      );
      res.status(200).json({
        success: true,
        message: "Teacher deleted successfully.",
        data: deletedTeacher,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to delete teacher",
      });
    }
  };

  addManyTeachers = async (req: Request, res: Response): Promise<void> => {
    try {
      const { teachers } = req.body;
      const organizationId = String(req.user!.organizationId);

      if (!organizationId) {
        res.status(400).json({
          success: false,
          message: "Organization ID is required",
        });
        return;
      }

      const createdTeachers = await this.teacherService.addManyTeachers(
        teachers,
        organizationId,
      );
      res.status(201).json({
        success: true,
        message: "Teachers created successfully.",
        data: createdTeachers,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to create teachers",
      });
    }
  };
}

export default new TeacherController(teacherService);
