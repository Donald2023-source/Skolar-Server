import organizationService from "./organization.service";
import type { Request, Response } from "express";
type OrganizationServiceType = typeof organizationService;

class OrganizationController {
  constructor(private organizationService: OrganizationServiceType) {}

  getOrganization = async (req: Request, res: Response): Promise<void> => {
    try {
      const organizationId = req.user!.organizationId;

      const organization =
        await this.organizationService.getOrganizationProfile(
          String(organizationId),
        );
      console.log("Organization profile retrieved:", organization);

      res.status(200).json({
        message: "Organization retrieved successfully",
        organization,
      });
    } catch (error) {
      res.status(404).json({
        error: (error as Error).message,
      });
    }
  };

   getOrganizationStatistics = async(req: Request, res: Response):Promise<void> => {
    try {
      const organizationId = String(req.user?.organizationId);

      if (!organizationId) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const statistics = await this.organizationService.getOrganizationStatistics(organizationId)

       res.status(200).json({
        success: true,
        message: "Organization statistics retrieved successfully",
        data: statistics,
      });
    } catch (error) {
      res.status(500).json({
        message: "Something went wrong",
        error: error,
      });
    }
  }
}

export default new OrganizationController(organizationService);
