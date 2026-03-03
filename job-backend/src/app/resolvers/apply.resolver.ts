export const successResponse = (data: any) => {
  return {
    success: true,
    data,
    message: "Successfully created application",
  }
}

export const errorResponse = (error: any) => {
  return {
    success: false,
    data: null,
    message: error.message || "Internal Server Error",
  }
}
