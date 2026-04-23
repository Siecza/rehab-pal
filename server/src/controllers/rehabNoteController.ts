import type { Request, Response } from "express";
import { Types } from "mongoose";
import { API_ERRORS, API_MESSAGES } from "../constants/apiConstants";
import {
  createRehabNoteSchema,
  rehabNoteUserIdParamsSchema,
} from "../schemas/rehabNoteSchema";
import {
  addRehabNote,
  getRehabNotesByUserId,
} from "../services/rehabNoteService";

export const getRehabNotesForUser = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const parsedParams = rehabNoteUserIdParamsSchema.safeParse(req.params);

    if (!parsedParams.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsedParams.error.flatten(),
      });
    }

    const { id } = parsedParams.data;

    if (!Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: API_MESSAGES.INVALID_USER_ID,
      });
    }

    const notes = await getRehabNotesByUserId(id);

    return res.status(200).json({
      data: notes,
    });
  } catch (error) {
    console.error("getRehabNotesForUser error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_REHAB_NOTES_FAILED,
    });
  }
};

export const createRehabNoteForUser = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUser = res.locals.session?.user;
    const sessionRoles = sessionUser?.roles ?? [];

    if (!sessionUser?.id) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("physio") && !sessionRoles.includes("admin")) {
      return res.status(403).json({
        message: API_MESSAGES.FORBIDDEN,
      });
    }

    const parsedParams = rehabNoteUserIdParamsSchema.safeParse(req.params);

    if (!parsedParams.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsedParams.error.flatten(),
      });
    }

    const { id } = parsedParams.data;

    if (!Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: API_MESSAGES.INVALID_USER_ID,
      });
    }

    const parsedBody = createRehabNoteSchema.safeParse(req.body);

    if (!parsedBody.success) {
      return res.status(400).json({
        message: API_MESSAGES.INVALID_REHAB_NOTE,
        errors: parsedBody.error.flatten(),
      });
    }

    const authorName =
      sessionUser.fullName ||
      `${sessionUser.firstName ?? ""} ${sessionUser.lastName ?? ""}`.trim() ||
      API_MESSAGES.UNKNOWN_USER;

    const createdNote = await addRehabNote({
      userId: id,
      authorId: sessionUser.id,
      authorName,
      note: parsedBody.data.note,
    });

    if (!createdNote) {
      return res.status(400).json({
        message: API_ERRORS.CREATE_REHAB_NOTE_FAILED,
      });
    }

    return res.status(201).json({
      data: createdNote,
    });
  } catch (error) {
    console.error("createRehabNoteForUser error:", error);

    return res.status(500).json({
      message: API_ERRORS.CREATE_REHAB_NOTE_FAILED,
    });
  }
};
