import { z } from "zod";

export const getSummariesQuerySchema = z.object({
  userId: z.string().trim().optional(),
});

export const createSummarySchema = z.object({
  userId: z.string().trim().optional(),
  title: z.string().trim().min(1),
  dateFrom: z.string().trim().min(1),
  dateTo: z.string().trim().min(1),
  summaryText: z.string().trim().min(1),
  overview: z.string().trim().min(1),
  trendSnapshot: z.string().trim().min(1),
  mainIssues: z.string().trim().min(1),
  functionalProgress: z.string().trim().min(1),
  responseToActivity: z.string().trim().min(1),
  exerciseAdherence: z.string().trim().min(1),
  discussionPoints: z.string().trim().min(1),
});

export const generateSummarySchema = z.object({
  userId: z.string().trim().optional(),
  title: z.string().trim().optional(),
  dateFrom: z.string().trim().min(1),
  dateTo: z.string().trim().min(1),
});
