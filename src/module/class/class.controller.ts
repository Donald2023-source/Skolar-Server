import { ClassSchema } from "./class.schema";
import classService from "./class.service";
import type { Request, Response } from "express";

type ClassServiceType = typeof classService;

class ClassController {
  constructor(private classService: ClassServiceType) {}

  createSchoolClass = async (req: Request, res: Response): Promise<void> => {
    const organizationId = String(req?.user?.organizationId);
    const { name } = req.body;
    if (organizationId) {
      res.status(401).json({
        message: "Organization Id is unavailable",
      });
      return;
    }

    const SchoolClass = await this.classService.CreateSchoolClass(
      name,
      organizationId,
    );

    res.status(201).json({
      message: `Class Created Successfully!`,
      Class: SchoolClass,
    });
    return;
  };
}

export default new ClassController(classService);
