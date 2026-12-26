import { PrismaClient } from "@prisma/client";
import { AddTeacherInputType } from "./teacher.schema";
import { generateStaffId } from "../../utils/generateStaffId";
import { hashPassword } from "../../utils/passwordUtils";

const prisma = new PrismaClient();
const password = process.env.DEFAULT_PASSWORD!;
class TeacherService {
  async createTeacher(data: AddTeacherInputType, organizationId: number) {
    const { firstName, lastName, email } = data;

    const existingTeacher = await prisma.teacher.findUnique({
      where: { email },
    });

    if (existingTeacher) {
      throw new Error("A teacher with this email already exists");
    }

    const defaultPassword = "123456";
    const hashedPassword = await hashPassword(defaultPassword);

    const teacher = await prisma.$transaction(async (tx) => {
      // 1. Get or create the organization's staff ID sequence
      const sequence = await tx.staffIdSequence.upsert({
        where: {
          organizationId,
        },
        create: {
          organizationId,
          lastSequence: 1,
        },
        update: {
          lastSequence: {
            increment: 1,
          },
        },
      });

      // 2. Generate the staff ID
      const staffId = generateStaffId(sequence.lastSequence);

      const newTeacher = await tx.teacher.create({
        data: {
          firstName,
          lastName,
          email,
          password: hashedPassword,
          staffId,
          organizationId,
          mustChangePassword: true,
        },
      });

      return newTeacher;
    });

    return teacher;
  }

  async getAllTeachers(organizationId: number) {
    const teachers = await prisma.teacher.findMany({
      where: {
        organizationId,
      },
    });
    return teachers.map(({ password, ...teacher }) => teacher);
  }

  async getTeacherById(teacherId: number, organizationId: number) {
    const teacher = await prisma.teacher.findMany({
      where: { id: teacherId, organizationId: organizationId },
    });
    return teacher;
  }

  async deleteTeacher(teacherId: number, organizationId: number) {
    const deletedTeacher = await prisma.teacher.delete({
      where: { id: teacherId, organizationId: organizationId },
    });
    return deletedTeacher;
  }
}

export default new TeacherService();
