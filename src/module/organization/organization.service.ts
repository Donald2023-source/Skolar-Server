import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
class OrganizationService {
  async getOrganizationProfile(organizationId: string) {
    const organization = await prisma.organization.findUnique({
      where: {
        id: organizationId,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!organization) {
      throw new Error("Organization not found");
    }

    return organization;
  }

  async getOrganizationStatistics(organizationId: string) {
    const [
      totalStudents,
      totalTeachers,
      totalClasses,
      totalSubmissions,
      pendingSubmissions,
      publishedSubmissions,
    ] = await Promise.all([
      prisma.student.count({
        where: { organizationId },
      }),

      prisma.teacher.count({
        where: { organizationId },
      }),

      prisma.schoolClass.count({
        where: { organizationId },
      }),

      prisma.resultSubmission.count({
        where: {
          classSubject: {
            teacher: {
              organizationId,
            },
          },
        },
      }),

      prisma.resultSubmission.count({
        where: {
          status: "SUBMITTED",
          classSubject: {
            teacher: {
              organizationId,
            },
          },
        },
      }),

      prisma.resultSubmission.count({
        where: {
          status: "PUBLISHED",
          classSubject: {
            teacher: {
              organizationId,
            },
          },
        },
      }),
    ]);

    return {
      totalStudents,
      totalTeachers,
      totalClasses,
      totalSubmissions,
      pendingSubmissions,
      publishedSubmissions,
    };
  }
}

export default new OrganizationService();
