import type { Request, Response } from "express";
import { API_ERRORS, API_MESSAGES } from "../constants/apiConstants";
import {
  createUserSummary,
  getEntriesForRange,
  getUserSummaries,
} from "../services/summaryService";
import { createSummarySchema, generateSummarySchema } from "../schemas/summarySchema";
import { generateSummaryAi } from "../services/aiService";
import { getPatientAiContext } from "../services/patientContextService";
import { getSummariesQuerySchema } from "../schemas/summarySchema";

export const getSummariesController = async (req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = getSummariesQuerySchema.safeParse(req.query);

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
        message: API_MESSAGES.FORBIDDEN,
      });
    }

    const summaries = await getUserSummaries(requestedUserId);

    return res.status(200).json({
      data: summaries,
    });
  } catch (error) {
    console.error("getSummariesController error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_SUMMARIES_FAILED,
    });
  }
};


export const createSummaryController = async (req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = createSummarySchema.safeParse(req.body);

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
        message: API_MESSAGES.FORBIDDEN,
      });
    }

    const created = await createUserSummary(
      requestedUserId,
      sessionUserId,
      {
        title: parsed.data.title,
        dateFrom: parsed.data.dateFrom,
        dateTo: parsed.data.dateTo,
        summaryText: parsed.data.summaryText,
        overview: parsed.data.overview,
        trendSnapshot: parsed.data.trendSnapshot,
        mainIssues: parsed.data.mainIssues,
        functionalProgress: parsed.data.functionalProgress,
        responseToActivity: parsed.data.responseToActivity,
        exerciseAdherence: parsed.data.exerciseAdherence,
        discussionPoints: parsed.data.discussionPoints,
      }
    );

    return res.status(201).json({
      data: created,
    });
  } catch (error) {
    console.error("createSummaryController error:", error);

    return res.status(500).json({
      message: API_ERRORS.CREATE_SUMMARY_FAILED,
    });
  }
};



export const generateSummaryController = async (
  req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = generateSummarySchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const { userId, dateFrom, dateTo, title } = parsed.data;

    const requestedUserId =
      userId && userId.trim() ? userId : sessionUserId;

    const isPhysio = sessionRoles.includes("physio");
    const isAdmin = sessionRoles.includes("admin");

    if (requestedUserId !== sessionUserId && !isPhysio && !isAdmin) {
      return res.status(403).json({
        message: API_MESSAGES.FORBIDDEN,
      });
    }

    const entries = await getEntriesForRange(
      requestedUserId,
      dateFrom,
      dateTo
    );

    const patientContext = await getPatientAiContext(requestedUserId);

    const generatedSummary = await generateSummaryAi({
      entries: entries.map((entry) => ({
        date: entry.entryDate,
        painLevel: entry.painLevel ?? null,
        fatigue: entry.fatigue ?? null,
        mobility: entry.mobility ?? null,
        confidence: entry.confidence ?? null,
        notes: entry.notes ?? null,
      })),
      patientName: patientContext.firstName ?? "Patient",
      injury: patientContext.injury ?? null,
      phase: patientContext.phase ?? null,
    });

    const created = await createUserSummary(
      requestedUserId,
      sessionUserId,
      {
        title:
          title && title.trim()
            ? title
            : isPhysio
            ? "Client Summary Output"
            : "Summary Output",
        dateFrom,
        dateTo,
        ...generatedSummary,
      }
    );

    return res.status(201).json({
      data: created,
    });
  } catch (error) {
    console.error("generateSummaryController error:", error);

    return res.status(500).json({
      message: API_ERRORS.GENERATE_SUMMARY_FAILED,
    });
  }
};
