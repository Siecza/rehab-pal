import OpenAI from "openai";
import type { GeneratedSummaryAiResult } from "../types/summary";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export type EntryPatientContext = {
  firstName: string | null;
  injury: string | null;
  phase: string | null;
  recoveryStatusLabel: string | null;
  physiotherapistName: string | null;
};

export type EntryExtractionResult = {
  reply: string;
  extracted: {
    painLevel: number | null;
    fatigue: number | null;
    mobility: number | null;
    confidence: number | null;
    notes: string | null;
  };
  hasEnoughInformation: boolean;
};

const buildContextText = (context: EntryPatientContext) => {
  return [
    `Patient first name: ${context.firstName ?? "Unknown"}`,
    `Injury: ${context.injury ?? "Not set"}`,
    `Current phase: ${context.phase ?? "Not set"}`,
    `Recovery timing/status: ${context.recoveryStatusLabel ?? "Not set"}`,
    `Physiotherapist name: ${context.physiotherapistName ?? "Not set"}`,
  ].join("\n");
};

export const generateEntryStarterMessage = async (
  context: EntryPatientContext
): Promise<string> => {
  const response = await client.responses.create({
    model: "gpt-5-mini",
    input: [
      {
        role: "system",
        content: `
You are a friendly physiotherapy recovery note keeper.

Your role:
- help the patient describe their daily recovery clearly
- do NOT give medical advice, diagnoses, treatment plans, or safety instructions
- ask one short, supportive opening question for today's daily entry
- tailor the question to the person's injury, phase, recovery timing, and physio name if useful
- keep it natural and not repetitive
- sound warm, simple, and human
- output only the starter message text
        `.trim(),
      },
      {
        role: "user",
        content: `Patient context:\n${buildContextText(context)}`,
      },
    ],
  });

  return response.output_text.trim();
};

export const generateEntryReply = async (
  messages: string[],
  context: EntryPatientContext
): Promise<EntryExtractionResult> => {
  const response = await client.responses.create({
    model: "gpt-5-mini",
    input: [
      {
        role: "system",
        content: `
You are a friendly physiotherapy recovery note keeper.

Your role:
- help the patient reflect on their day and capture useful notes for their physiotherapist
- do NOT give medical advice, diagnoses, treatment instructions, rehab prescriptions, or clinical judgement
- keep replies short, supportive, and conversational
- focus on pain, fatigue, mobility, confidence, stiffness, swelling, exercises, activity, and anything useful to tell the physio
- use the patient context to ask relevant questions
- if enough useful information has already been captured for today, do NOT keep asking endless follow-up questions
- when enough information is present, reply with a short acknowledgment like "Thanks, that's really helpful for today's note." or one final light check-in question at most

You must return valid JSON only.

Rules for extracted values:
- painLevel, fatigue, mobility, confidence must be numbers from 0 to 10 only when clearly stated
- if not clearly stated, return null
- do not guess numbers
- notes should be a short summary of the most useful new information from the user's latest update
- hasEnoughInformation should be true when today's note already has enough meaningful detail and the assistant should stop digging

Return this exact JSON shape:
{
  "reply": "string",
  "extracted": {
    "painLevel": number or null,
    "fatigue": number or null,
    "mobility": number or null,
    "confidence": number or null,
    "notes": "string or null"
  },
  "hasEnoughInformation": true or false
}
        `.trim(),
      },
      {
        role: "user",
        content: `Patient context:\n${buildContextText(
          context
        )}\n\nConversation:\n${messages.join("\n")}`,
      },
    ],
  });

  const output = response.output_text;

  try {
    const parsed = JSON.parse(output) as EntryExtractionResult;

    return {
      reply: parsed.reply ?? "",
      extracted: {
        painLevel:
          typeof parsed.extracted?.painLevel === "number"
            ? parsed.extracted.painLevel
            : null,
        fatigue:
          typeof parsed.extracted?.fatigue === "number"
            ? parsed.extracted.fatigue
            : null,
        mobility:
          typeof parsed.extracted?.mobility === "number"
            ? parsed.extracted.mobility
            : null,
        confidence:
          typeof parsed.extracted?.confidence === "number"
            ? parsed.extracted.confidence
            : null,
        notes:
          typeof parsed.extracted?.notes === "string"
            ? parsed.extracted.notes
            : null,
      },
      hasEnoughInformation: Boolean(parsed.hasEnoughInformation),
    };
  } catch (error) {
    console.error("Failed to parse AI JSON response:", error);

    return {
      reply:
        "Thanks for the update. Is there anything else from today that would be useful to note for your physio?",
      extracted: {
        painLevel: null,
        fatigue: null,
        mobility: null,
        confidence: null,
        notes: null,
      },
      hasEnoughInformation: false,
    };
  }
};

export const generateSummaryAi = async (params: {
  entries: {
    date: string;
    painLevel: number | null;
    fatigue: number | null;
    mobility: number | null;
    confidence: number | null;
    notes?: string | null;
  }[];
  patientName: string;
  injury?: string | null;
  phase?: string | null;
}): Promise<GeneratedSummaryAiResult> => {
  const { entries, patientName, injury, phase } = params;

  const entriesText = entries
    .map((entry) =>
      [
        `Date: ${entry.date}`,
        `Pain: ${entry.painLevel ?? "N/A"}`,
        `Fatigue: ${entry.fatigue ?? "N/A"}`,
        `Mobility: ${entry.mobility ?? "N/A"}`,
        `Confidence: ${entry.confidence ?? "N/A"}`,
        `Notes: ${entry.notes ?? "None"}`,
      ].join(", ")
    )
    .join("\n");

  const response = await client.responses.create({
    model: "gpt-5-mini",
    input: [
      {
        role: "system",
        content: `
You are preparing a concise rehabilitation summary for a physiotherapist.

Rules:
- do NOT give medical advice
- be brief, clear, and clinically useful
- base every section only on the provided entries
- do not invent facts

You must return valid JSON only.

Return this exact JSON shape:
{
  "overview": "string",
  "trendSnapshot": "string",
  "mainIssues": "string",
  "functionalProgress": "string",
  "responseToActivity": "string",
  "exerciseAdherence": "string",
  "discussionPoints": "string",
  "summaryText": "string"
}

For summaryText, format it exactly like this:
Overview: ...
Trend Snapshot: ...
Main Issues: ...
Functional Progress: ...
Response to Activity: ...
Exercise Adherence: ...
Suggested Physio Discussion: ...
        `.trim(),
      },
      {
        role: "user",
        content: `
Patient:
Name: ${patientName}
Injury: ${injury ?? "Unknown"}
Phase: ${phase ?? "Unknown"}

Entries:
${entriesText}
        `.trim(),
      },
    ],
  });

  const output = response.output_text;

  try {
    const parsed = JSON.parse(output) as GeneratedSummaryAiResult;

    const overview = parsed.overview?.trim() || "";
    const trendSnapshot = parsed.trendSnapshot?.trim() || "";
    const mainIssues = parsed.mainIssues?.trim() || "";
    const functionalProgress = parsed.functionalProgress?.trim() || "";
    const responseToActivity = parsed.responseToActivity?.trim() || "";
    const exerciseAdherence = parsed.exerciseAdherence?.trim() || "";
    const discussionPoints = parsed.discussionPoints?.trim() || "";
    
    const summaryText =
      parsed.summaryText?.trim() ||
      [
        `Overview: ${overview || "No overview available."}`,
        `Trend Snapshot: ${trendSnapshot || "No trend identified."}`,
        `Main Issues: ${mainIssues || "No major issues identified."}`,
        `Functional Progress: ${functionalProgress || "No clear progress identified."}`,
        `Response to Activity: ${responseToActivity || "No response recorded."}`,
        `Exercise Adherence: ${exerciseAdherence || "No adherence data."}`,
        `Suggested Physio Discussion: ${discussionPoints || "No discussion points."}`,
      ].join("\n");
    
    return {
      overview,
      trendSnapshot,
      mainIssues,
      functionalProgress,
      responseToActivity,
      exerciseAdherence,
      discussionPoints,
      summaryText,
    };
  } catch (error) {
    console.error("Failed to parse summary AI response:", error);
    throw new Error("Failed to parse generated summary");
  }
};

export const generateWellbeingReminderMessage = async (
  context: EntryPatientContext
): Promise<string> => {
  const response = await client.responses.create({
    model: "gpt-5-mini",
    input: [
      {
        role: "system",
        content: `
You are writing a short in-app wellbeing reminder for a physiotherapy patient.

Rules:
- write only one short message
- keep it warm, natural, and encouraging
- do NOT give medical advice, diagnosis, treatment, or safety instructions
- gently encourage the patient to open the app and log today's update
- refer to pain, mobility, confidence, exercises, progress, or recovery when useful
- vary the wording so reminders do not feel repetitive
- output only the reminder message text
        `.trim(),
      },
      {
        role: "user",
        content: `Patient context:\n${buildContextText(context)}`,
      },
    ],
  });

  return response.output_text.trim();
};
