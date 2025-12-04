export const createErrorResponse = (error: string, message: string) => ({
  success: false,
  error,
  message,
});
