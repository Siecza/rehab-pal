import type { Request, Response } from "express";
import { API_ERRORS, API_MESSAGES } from "../constants/apiConstants";
import { generateEntryReply } from "../services/aiService";
import { getPatientAiContext } from "../services/patientContextService";
import { getEntryAiReplySchema } from "../schemas/aiSchema";

export const getEntryAiReplyController = async (
  req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsedBody = getEntryAiReplySchema.safeParse(req.body);

    if (!parsedBody.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsedBody.error.flatten(),
      });
    }

    const { messages } = parsedBody.data;

    const patientContext = await getPatientAiContext(sessionUserId);
    const result = await generateEntryReply(messages, patientContext);

    return res.status(200).json({
      data: result,
    });
  } catch (error) {
    console.error("getEntryAiReplyController error:", error);

    return res.status(500).json({
      message: API_ERRORS.GENERATE_AI_REPLY_FAILED,
    });
  }
};
