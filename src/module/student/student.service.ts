
import { PrismaClient, Prisma } from "@prisma/client";
import { AddStudentInputType } from "./student.schema";
import { generateStudentId } from "../../utils/generateStudentId";
import { hashPassword } from "../../utils/passwordUtils";

const prisma = new PrismaClient();

class StudentService {
  private async createStudentWithTx(
    tx: Prisma.TransactionClient,
    data: AddStudentInputType,
    organizationId: string,
    hashedPassword: string,
  ) {
    const { firstName, lastName, email, gender, entryClassId } = data;

    // Verify that the class belongs to this organization.
    const schoolClass = await tx.schoolClass.findFirst({
      where: {
        id: entryClassId,
        organizationId: organizationId.toString(),
      },
    });

    if (!schoolClass) {
      throw new Error("Class not found in this organization");
    }

    const admissionYear = new Date().getFullYear();

    // Get or increment the organization's admission sequence.
    const sequence = await tx.studentIdSequence.upsert({
      where: {
        organizationId_admissionYear: {
          organizationId: organizationId.toString(),
          admissionYear,
        },
      },
      create: {
        organizationId: organizationId.toString(),
        admissionYear,
        lastSeq: 1,
      },
      update: {
        lastSeq: {
          increment: 1,
        },
      },
    });

    const studentCode = generateStudentId(
      sequence.lastSeq,
      admissionYear,
    );

    const student = await tx.student.create({
      data: {
        firstName,
        lastName,
        email,
        gender,
        password: hashedPassword,
        studentCode,
        year: admissionYear,
        seqNumber: sequence.lastSeq,
        organizationId: organizationId.toString(),
        entryClassId,
        mustChangePassword: true,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        studentCode: true,
        year: true,
        seqNumber: true,
        entryClassId: true,
        organizationId: true,
        admissionDate: true,
        mustChangePassword: true,
        createdAt: true,
      },
    });

    return student;
  }


  async createStudent(
    data: AddStudentInputType,
    organizationId: string,
  ) {
    const defaultPassword = process.env.DEFAULT_PASSWORD;

    if (!defaultPassword) {
      throw new Error("DEFAULT_PASSWORD is not configured");
    }

    const hashedPassword = await hashPassword(defaultPassword);

    return prisma.$transaction(async (tx) => {
      return this.createStudentWithTx(
        tx,
        data,
        String(organizationId),
        hashedPassword,
      );
    });
  }

  // GET ALL STUDENTS
  async getAllStudents(organizationId: string) {
    return prisma.student.findMany({
      where: {
        organizationId: organizationId.toString(),
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        studentCode: true,
        year: true,
        entryClassId: true,
        admissionDate: true,
        mustChangePassword: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  // GET ONE STUDENT
  async getStudentById(
    studentId: number,
    organizationId: string,
  ) {
    const student = await prisma.student.findFirst({
      where: {
        id: studentId,
        organizationId: organizationId.toString(),
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        studentCode: true,
        year: true,
        seqNumber: true,
        entryClassId: true,
        admissionDate: true,
        mustChangePassword: true,
        createdAt: true,
      },
    });

    if (!student) {
      throw new Error("Student not found");
    }

    return student;
  }

  // DELETE STUDENT
  async deleteStudent(
    studentId: number,
    organizationId: string,
  ) {
    const result = await prisma.student.deleteMany({
      where: {
        id: studentId,
        organizationId: organizationId.toString(),
      },
    });

    if (result.count === 0) {
      throw new Error("Student not found");
    }

    return {
      message: "Student deleted successfully",
    };
  }

  // ADD MANY STUDENTS
  async addManyStudents(
    students: AddStudentInputType[],
    organizationId: string,
  ) {
    if (students.length === 0) {
      throw new Error("Please provide at least one student");
    }

    const defaultPassword = process.env.DEFAULT_PASSWORD;

    if (!defaultPassword) {
      throw new Error("DEFAULT_PASSWORD is not configured");
    }

    const hashedPassword = await hashPassword(defaultPassword);

    return prisma.$transaction(async (tx) => {
      const createdStudents = [];

      for (const studentData of students) {
        const student = await this.createStudentWithTx(
          tx,
          studentData,
          String(organizationId),
          hashedPassword,
        );

        createdStudents.push(student);
      }

      return createdStudents;
    });
  }
}

export default new StudentService();
