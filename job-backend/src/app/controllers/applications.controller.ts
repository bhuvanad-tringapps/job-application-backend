import { getAllApplications } from "../services/application.service"
import { NextApiRequest, NextApiResponse } from "next"

export const getApplicationsController = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const applications = await getAllApplications()
    res.status(200).json({ success: true, data: applications })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

