import type { Request, Response } from "express";
import { API_ERRORS, API_MESSAGES } from "../constants/apiConstants";
import {
  addMessageToEntrySession,
  getOrCreateCurrentEntrySession,
  getUserEntries,
  getUserEntryByDate,
  updateEntrySessionFields,
} from "../services/entryService";
import {
  addEntryMessageSchema,
  getEntriesQuerySchema,
  getEntryByDateParamsSchema,
  updateEntrySessionSchema,
} from "../schemas/entrySchema";
import { getZodErrorMessage } from "../utils/zodError";

export const getCurrentEntrySessionController = async (
  _req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const entry = await getOrCreateCurrentEntrySession(sessionUserId);

    return res.status(200).json({
      data: entry,
    });
  } catch (error) {
    console.error("getCurrentEntrySessionController error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_CURRENT_ENTRY_FAILED,
    });
  }
};

export const getEntriesController = async (req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = getEntriesQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const requestedUserId =
      parsed.data.userId && parsed.data.userId.trim()
        ? parsed.data.userId
        : sessionUserId;

    const isPhysio = sessionRoles.includes("physio");
    const isAdmin = sessionRoles.includes("admin");

    if (requestedUserId !== sessionUserId && !isPhysio && !isAdmin) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const entries = await getUserEntries(requestedUserId);

    return res.status(200).json({
      data: entries,
    });
  } catch (error) {
    console.error("getEntriesController error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_ENTRIES_FAILED,    
    });
  }
};

export const getEntryByDateController = async (
  req: Request<{ date: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = getEntryByDateParamsSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const { date } = parsed.data;

    const entry = await getUserEntryByDate(sessionUserId, date);

    return res.status(200).json({
      data: entry,
    });
  } catch (error) {
    console.error("getEntryByDateController error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_ENTRY_FAILED,
    });
  }
};

export const addEntryMessageController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const { id } = req.params;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = addEntryMessageSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: getZodErrorMessage(parsed.error),
      });
    }

    const { sender, text } = parsed.data;

    const updated = await addMessageToEntrySession(id, sender, text.trim());

    return res.status(200).json({
      data: updated,
    });
  } catch (error) {
    console.error("addEntryMessageController error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.ADD_ENTRY_MESSAGE_FAILED;

    const statusCode = message === API_MESSAGES.ENTRY_NOT_FOUND ? 404 : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};

export const updateEntrySessionController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const { id } = req.params;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updateEntrySessionSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: getZodErrorMessage(parsed.error),
      });
    }

    const updated = await updateEntrySessionFields(id, {
      ...(parsed.data.painLevel !== undefined
        ? { painLevel: parsed.data.painLevel }
        : {}),
      ...(parsed.data.fatigue !== undefined
        ? { fatigue: parsed.data.fatigue }
        : {}),
      ...(parsed.data.mobility !== undefined
        ? { mobility: parsed.data.mobility }
        : {}),
      ...(parsed.data.confidence !== undefined
        ? { confidence: parsed.data.confidence }
        : {}),
      ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
      ...(parsed.data.status !== undefined
        ? { status: parsed.data.status }
        : {}),
    });

    return res.status(200).json({
      data: updated,
    });
  } catch (error) {
    console.error("updateEntrySessionController error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.UPDATE_ENTRY_SESSION_FAILED;

    const statusCode = message === API_MESSAGES.ENTRY_NOT_FOUND ? 404 : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};
