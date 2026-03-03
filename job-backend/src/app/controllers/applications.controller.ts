import { getAllApplications } from "../services/applications.service"
import { NextApiRequest, NextApiResponse } from "next"

export const getApplicationsController = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const applications = await getAllApplications()
    res.status(200).json({ success: true, data: applications, message: "Applications retrieved successfully" })
  } catch (error: any) {
    res.status(500).json({ success: false, data: null, message: error.message })
  }
}

