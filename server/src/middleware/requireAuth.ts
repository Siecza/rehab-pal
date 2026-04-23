import { API_MESSAGES } from "../constants/apiConstants";
import type { Request, Response, NextFunction } from "express";

export const requireAuth = (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!res.locals.session?.user?.id) {
    return res.status(401).json({
      message: API_MESSAGES.UNAUTHORISED,
    });
  }

  next();
};