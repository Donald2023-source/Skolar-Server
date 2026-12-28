
import type { Request, Response } from "express";
import {
  addStudentSchema,
  addManyStudentsSchema,
} from "./student.schema";
import studentService from "./student.service";

type StudentServiceType = typeof studentService;

class StudentController {
  constructor(private studentService: StudentServiceType) {}

  createStudent = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = addStudentSchema.parse(req.body);
      const organizationId = req.user!.organizationId;

      const student = await this.studentService.createStudent(
        data,
        organizationId,
      );

      res.status(201).json({
        success: true,
        message: "Student admitted successfully.",
        data: student,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to admit student",
      });
    }
  };

  getAllStudents = async (req: Request, res: Response): Promise<void> => {
    try {
      const organizationId = req.user!.organizationId;

      const students = await this.studentService.getAllStudents(
        organizationId,
      );

      res.status(200).json({
        success: true,
        message: "Students retrieved successfully.",
        data: students,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to retrieve students",
      });
    }
  };

  getStudentById = async (req: Request, res: Response): Promise<void> => {
    try {
      const studentId = Number(req.params.studentId);
      const organizationId = req.user!.organizationId;

      if (!Number.isInteger(studentId) || studentId <= 0) {
        res.status(400).json({
          success: false,
          message: "Invalid student ID",
        });
        return;
      }

      const student = await this.studentService.getStudentById(
        studentId,
        String(organizationId),
      );

      res.status(200).json({
        success: true,
        message: "Student retrieved successfully.",
        data: student,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to retrieve student",
      });
    }
  };

  deleteStudent = async (req: Request, res: Response): Promise<void> => {
    try {
      const studentId = Number(req.params.studentId);
      const organizationId = req.user!.organizationId;

      if (!Number.isInteger(studentId) || studentId <= 0) {
        res.status(400).json({
          success: false,
          message: "Invalid student ID",
        });
        return;
      }

      const deletedStudent = await this.studentService.deleteStudent(
        studentId,
        String(organizationId),
      );

      res.status(200).json({
        success: true,
        message: "Student deleted successfully.",
        data: deletedStudent,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to delete student",
      });
    }
  };

  addManyStudents = async (req: Request, res: Response): Promise<void> => {
    try {
      const { students } = addManyStudentsSchema.parse(req.body);
      const organizationId = req.user!.organizationId;

      const createdStudents = await this.studentService.addManyStudents(
        students,
        organizationId,
      );

      res.status(201).json({
        success: true,
        message: "Students admitted successfully.",
        data: createdStudents,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Failed to admit students",
      });
    }
  };
}

export default new StudentController(studentService);
