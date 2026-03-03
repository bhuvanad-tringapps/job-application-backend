import { createApplicationService } from "../services/apply.service"

export const createApplicationController = async (body: any) => {
  if (!body.email || !body.fullName) {
    throw new Error("Missing required fields")
  }

  const application = await createApplicationService(body)

  return application
}
