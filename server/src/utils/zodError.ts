import { ZodError } from "zod";

export const getZodErrorMessage = (error: ZodError) => {
  const firstIssue = error.issues[0];

  if (!firstIssue) {
    return "Validation failed";
  }

  return firstIssue.message;
};
