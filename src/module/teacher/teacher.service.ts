import { PrismaClient } from "@prisma/client";
import { AddTeacherInputType } from "./teacher.schema";
import { generateStaffId } from "../../utils/generateStaffId";
import { hashPassword } from "../../utils/passwordUtils";

const prisma = new PrismaClient();
const password = process.env.DEFAULT_PASSWORD!;
class TeacherService {
  async createTeacher(data: AddTeacherInputType, organizationId: string) {
    const { firstName, lastName, email, gender } = data;

    const existingTeacher = await prisma.teacher.findUnique({
      where: { email },
    });

    if (existingTeacher) {
      throw new Error("A teacher with this email already exists");
    }

    const defaultPassword = "123456";
    const hashedPassword = await hashPassword(defaultPassword);

    const teacher = await prisma.$transaction(async (tx) => {
      // 1. Get the organization's unique code
      const organization = await tx.organization.findUnique({
        where: { id: organizationId },
        select: { code: true },
      });

      if (!organization) {
        throw new Error("Organization not found");
      }

      // 2. Get or create the organization's staff ID sequence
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

      // 3. Generate the staff ID
      const staffId = generateStaffId(organization.code, sequence.lastSequence);

      // 4. Create the teacher
      const newTeacher = await tx.teacher.create({
        data: {
          firstName,
          lastName,
          email,
          password: hashedPassword,
          staffId,
          organizationId,
          mustChangePassword: true,
          gender
        },
      });

      return newTeacher;
    });

    return teacher;
  }

  async getAllTeachers(organizationId: string) {
    const teachers = await prisma.teacher.findMany({
      where: {
        organizationId: String(organizationId),
      },
    });
    return teachers.map(({ password, ...teacher }) => teacher);
  }

  async getTeacherById(teacherId: string, organizationId: string) {
    const teacher = await prisma.teacher.findMany({
      where: { id: teacherId, organizationId: String(organizationId) },
    });
    return teacher;
  }

  async deleteTeacher(teacherId: string, organizationId: string) {
    const teacher = await prisma.teacher.findMany({
      where: { id: teacherId, organizationId: String(organizationId) },
    });

    if (!teacher) {
      throw new Error("Teacher not found");
    }
    const deletedTeacher = await prisma.teacher.deleteMany({
      where: { id: teacherId, organizationId: String(organizationId) },
    });
    return deletedTeacher;
  }

  async addManyTeachers(
    teachers: AddTeacherInputType[],
    organizationId: string,
  ) {
    const createdTeachers = await prisma.$transaction(async (tx) => {
      const createdTeachersList = [];
      for (const teacherData of teachers) {
        const teacher = await this.createTeacher(
          teacherData,
          String(organizationId),
        );
        createdTeachersList.push(teacher);
      }
      return createdTeachersList;
    });
    return createdTeachers;
  }


  
}

export default new TeacherService();
