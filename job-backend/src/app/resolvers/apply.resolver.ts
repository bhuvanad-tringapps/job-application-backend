export const successResponse = (data: any) => {
  return {
    success: true,
    data,
  }
}

export const errorResponse = (error: any) => {
  return {
    success: false,
    message: error.message || "Internal Server Error",
  }
}
