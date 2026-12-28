import { Prisma, PrismaClient } from "@prisma/client";
import * as crypto from "crypto";

const prisma = new PrismaClient();
import {
  OrganizationRegInputType,
  OrganizationLoginInputType,
  ResetPasswordInput,
  TeacherLoginInputType,
} from "./auth.schema";
import { hashPassword, comparePasswords } from "../../utils/passwordUtils";
import jwt from "jsonwebtoken";
import sendMail from "../../services/SendMail";
import { passwordResetTemplate } from "../../utils/password-reset.template";
import bcrypt from "bcrypt";

import { generateOrganizationCode } from "../../utils/generateOrganizationCode";
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not configured");
}

class AuthService {
  async registerOrganization(data: OrganizationRegInputType) {
    const { name, location, email, phone, password } = data;

    const existing = await prisma.organization.findUnique({
      where: { email },
    });

    if (existing) {
      throw new Error("Organization with this email already exists.");
    }

    const hashedPassword = await hashPassword(password);

    let org;

    while (!org) {
      const code = generateOrganizationCode();

      try {
        org = await prisma.organization.create({
          data: {
            name,
            code,
            location,
            email,
            phone,
            password: hashedPassword,
          },
          select: {
            id: true,
            name: true,
            code: true,
            location: true,
            email: true,
            phone: true,
          },
        });
      } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === "P2002"
        ) {
          const target = error.meta?.target;

          if (Array.isArray(target) && target.includes("code")) {
            continue;
          }
        }

        throw error;
      }
    }

    const token = jwt.sign(
      {
        userId: org.id,
        organizationId: org.id,
        role: "ORGANIZATION",
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
        algorithm: "HS256",
      },
    );

    return { organization: org, token };
  }

  async loginOrganization(data: OrganizationLoginInputType) {
    const { email, password } = data;

    const organization = await prisma.organization.findUnique({
      where: { email },
    });

    if (!organization) {
      throw new Error("Invalid email or password.");
    }

    const isPasswordValid = await comparePasswords(
      password,
      organization.password,
    );

    if (!isPasswordValid) {
      throw new Error("Invalid email or password.");
    }

    const { password: _, ...organizationData } = organization;

    const token = jwt.sign(
      {
        userId: organization.id,
        organizationId: organization.id,
        role: "ORGANIZATION",
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
        algorithm: "HS256",
      },
    );

    return {
      organization: organizationData,
      token,
    };
  }

  async forgotPassword(email: string) {
    const organization = await prisma.organization.findUnique({
      where: { email },
    });

    if (!organization) {
      return {
        message: "If the account exists, a reset email will be sent.",
      };
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    await prisma.organization.update({
      where: { id: organization.id },
      data: {
        resetPasswordToken: hashedToken,
        // Store an absolute timestamp; databases commonly display this in UTC.
        resetPasswordExpires: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    console.log("NEW CODE", { resetToken, hashedToken });

    await this.sendPasswordResetEmail(organization.email, resetToken);

    return {
      message: "If the account exists, a reset email will be sent.",
    };
  }

  async sendPasswordResetEmail(email: string, resetToken: string) {
    const html = await passwordResetTemplate({
      resetToken,
      companyName: "School Portal",
    });

    return sendMail({
      to: email,
      subject: "Reset Your School Portal Password",
      html,
    });
  }

  async resetPassword(data: ResetPasswordInput) {
    const { token, newPassword } = data;

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    console.log("token", token);
    console.log("hashedToken:", hashedToken);

    const user = await prisma.organization.findFirst({
      where: {
        resetPasswordToken: hashedToken,
        resetPasswordExpires: {
          gte: new Date(),
        },
      },
    });

    console.log("user", user);

    if (!user) {
      throw new Error("Invalid or expired password reset token");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await prisma.organization.update({
      where: {
        id: user.id,
      },
      data: {
        password: hashedPassword,
        resetPasswordToken: null,
        resetPasswordExpires: null,
      },
    });

    return {
      message: "Password reset successfully",
    };
  }

  async teacherLogin(data: TeacherLoginInputType) {
    const { staffId, password } = data;

    const teacher = await prisma.teacher.findFirst({
      where: { staffId },
    });

    if (!teacher) {
      throw new Error("Invalid staff ID or password.");
    }

    const isPasswordValid = await comparePasswords(password, teacher.password);

    if (!isPasswordValid) {
      throw new Error("Invalid staff ID or password.");
    }
    const token = jwt.sign(
      {
        userId: teacher.id,
        organizationId: teacher.organizationId,
        role: "TEACHER",
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
        algorithm: "HS256",
      },
    );

    return { token, teacher };
  }

  async ChangeTeacherPassword(teacherId: string, newPassword: string) {
    const hashedPassword = await hashPassword(newPassword);

    const updatedTeacher = await prisma.teacher.update({
      where: { id: teacherId },
      data: {
        password: hashedPassword,
        mustChangePassword: false,
      },
    });
    return updatedTeacher;
  }

  async studentLogin(data: { studentCode: string; password: string }) {
    const { studentCode, password } = data;

    const student = await prisma.student.findFirst({
      where: { studentCode },
    });

    if (!student) {
      throw new Error("Invalid student code or password.");
    }

    const isPasswordValid = await comparePasswords(password, student.password);

    if (!isPasswordValid) {
      throw new Error("Invalid student code or password.");
    }
    const token = jwt.sign(
      {
        userId: student.id,
        organizationId: student.organizationId,
        role: "STUDENT",
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
        algorithm: "HS256",
      },
    );

    return { token, student };
  }
}

export default new AuthService();
