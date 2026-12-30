import { PrismaClient } from "@prisma/client";
import { ClassInputType } from "./class.schema";

const prisma = new PrismaClient();
class ClassService {
  async CreateSchoolClass(name: string, organizationId: string) {
    if (!name) {
      throw new Error("Name is required");
    }
    const existingClass = await prisma.schoolClass.findFirst({
      where: { name },
    });

    if (existingClass) {
      throw new Error("This class name already exisiting");
    }

    const SchoolClass = await prisma.schoolClass.create({
      data: {
        name,
        organizationId,
      },
    });

    return {SchoolClass}
  }
}

export default new ClassService();
