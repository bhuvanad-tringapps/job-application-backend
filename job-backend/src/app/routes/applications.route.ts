import { NextApiRequest, NextApiResponse } from "next"
import { getApplicationsController } from "../controllers/applications.controller"

export const getApplicationsRoute = async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  // Call the controller directly
  return getApplicationsController(req, res)
}