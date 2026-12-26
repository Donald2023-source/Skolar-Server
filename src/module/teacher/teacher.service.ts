import { PrismaClient } from "@prisma/client";
import { AddTeacherInputType } from "./teacher.schema";
import { generateStaffId } from "../../utils/generateStaffId";
import { hashPassword } from "../../utils/passwordUtils";

const prisma = new PrismaClient();
const password = process.env.DEFAULT_PASSWORD!;
class TeacherService {
  async createTeacher(data: AddTeacherInputType) {
    const { firstName, lastName, email, organizationId } = data;

    const existingTeacher = await prisma.teacher.findUnique({
      where: { email },
    });

    if (existingTeacher) {
      throw new Error("A user with this email already exists");
    }

    const hashedPassword = await hashPassword(password);

    const staffId = generateStaffId(organizationId);

    const teacher = await prisma.teacher.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        staffId,
        roleId: 2,
        organizationId: Number(organizationId),
      },
    });

    return teacher;
  }

  async getAllTeachers(organizationId: number) {
    const teachers = await prisma.teacher.findMany({
      where: {
        organizationId,
        roleId: 2,
      },
    });
    return teachers;
  }

  async getTeacherById(teacherId: number) {
    const teacher = await prisma.teacher.findUnique({
      where: { id: teacherId },
    });
    return teacher;
  }

  async deleteTeacher(teacherId: number) {
    const deletedTeacher = await prisma.teacher.delete({
      where: { id: teacherId },
    });
    return deletedTeacher;
  }

 
}

export default new TeacherService();
