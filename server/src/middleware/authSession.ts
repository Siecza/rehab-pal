import { getSession } from "@auth/express";
import { authConfig } from "../auth/authConfig";
import type { NextFunction, Request, Response } from "express";

export const authSession = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const session = await getSession(req, authConfig);
    res.locals.session = session;
    next();
  } catch (error) {
    next(error);
  }
};