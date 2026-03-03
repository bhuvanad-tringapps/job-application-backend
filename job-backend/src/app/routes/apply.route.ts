import { NextApiRequest, NextApiResponse } from "next"
import { createApplicationController } from "../controllers/apply.controller"
import { successResponse, errorResponse } from "../resolvers/apply.resolver"

export const applyRoute = async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  try {
    const application = await createApplicationController(req.body)

    return res.status(201).json(successResponse(application))
  } catch (error: any) {
    return res.status(500).json(errorResponse(error))
  }
}
