import authService from "./auth.service";
import {
  OrganizationRegInput,
  OrganizationLoginInput,
  ResetPasswordSchema,
} from "./auth.schema";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";

type AuthServiceType = typeof authService;

class AuthController {
  constructor(private authService: AuthServiceType) {}

  registerOrganization = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = OrganizationRegInput.parse(req.body);

      const result = await this.authService.registerOrganization(data);

      res.cookie("authToken", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });

      res.status(201).json({
        message: "Organization registered successfully",
        organization: result.organization,
      });
    } catch (error) {
      res.status(400).json({
        error: (error as Error).message,
      });
    }
  };

  loginOrganization = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = OrganizationLoginInput.parse(req.body);

      const result = await this.authService.loginOrganization(data);

      res.cookie("authToken", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });

      res.status(200).json({
        message: "Login successful",
        organization: result.organization,
      });
    } catch (error) {
      res.status(401).json({
        error: (error as Error).message,
      });
    }
  };

  forgotPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.body;

      const findOrg = await this.authService.forgotPassword(email);
      res.status(200).json({
        message: "Password reset link sent to your email",
      });
    } catch (error) {
      res.status(400).json({
        error: (error as Error).message,
      });
    }
  };

  async resetPassword(req: Request, res: Response): Promise<void> {
    try {
      const data = ResetPasswordSchema.parse(req.body);

      const result = await authService.resetPassword(data);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Unable to reset password",
      });
    }
  }

  logout = async (req: Request, res: Response): Promise<void> => {
    res.clearCookie("authToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res.status(200).json({
      message: "Logout successful",
    });
  };

 

  loginTeacher = async (req: Request, res: Response): Promise<void> => {
    try {
      const { staffId, password } = req.body;
      const result = await this.authService.teacherLogin({ staffId, password });

      res.cookie("authToken", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });

      res.status(200).json({
        message: "Login successful",
        teacher: result.teacher,
      });
    } catch (error) {
      res.status(401).json({
        error: (error as Error).message,
      });
    }
  };

  loginStudent = async (req: Request, res: Response): Promise<void> => {
    try {
      const { studentCode, password } = req.body;
      const result = await this.authService.studentLogin({ studentCode, password });

      res.cookie("authToken", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });

      res.status(200).json({
        message: "Login successful",
        student: result.student,
      });
    } catch (error) {
      res.status(401).json({
        error: (error as Error).message,
      });
    }
  };

  changeTeacherPassword = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const { newPassword } = req.body;
      const teacherId = req.user?.userId;
      const updatedTeacher = await this.authService.ChangeTeacherPassword(
        String(teacherId),
        newPassword,
      );
      res.status(200).json({
        message: "Password changed successfully",
        teacher: updatedTeacher,
      });
    } catch (error) {
      res.status(400).json({
        error: (error as Error).message,
      });
    }
  };
}

export default new AuthController(authService);
