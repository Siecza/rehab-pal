import dayjs from "dayjs";
import {
  appendMessageToEntry,
  createEntrySession,
  findCurrentInProgressEntryByUserId,
  findEntriesByUserId,
  findEntryByDate,
  updateEntryStructuredFields,
} from "../dataAccess/entryRepository";
import { getPatientAiContext } from "./patientContextService";
import { generateEntryStarterMessage } from "./aiService";
import { ApiEntry } from "../types/entry";

const mapEntryToApi = (entry: {
  _id: unknown;
  userId: unknown;
  entryDate: string;
  status: "in_progress" | "completed";
  messages: Array<{
    sender: "user" | "assistant";
    text: string;
    createdAt: Date | string;
  }>;
  painLevel?: number | null;
  fatigue?: number | null;
  mobility?: number | null;
  confidence?: number | null;
  notes?: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}): ApiEntry => {
  return {
    _id: String(entry._id),
    userId: String(entry.userId),
    entryDate: entry.entryDate,
    status: entry.status,
    messages: entry.messages.map((message) => ({
      sender: message.sender,
      text: message.text,
      createdAt: new Date(message.createdAt).toISOString(),
    })),
    painLevel: entry.painLevel ?? null,
    fatigue: entry.fatigue ?? null,
    mobility: entry.mobility ?? null,
    confidence: entry.confidence ?? null,
    notes: entry.notes ?? null,
    createdAt: new Date(entry.createdAt).toISOString(),
    updatedAt: new Date(entry.updatedAt).toISOString(),
  };
};

export const getOrCreateCurrentEntrySession = async (userId: string) => {
  const today = dayjs().format("YYYY-MM-DD");

  const existing = await findCurrentInProgressEntryByUserId(userId, today);

  if (existing) {
    return mapEntryToApi(existing.toObject());
  }

  const created = await createEntrySession(userId, today);

  const patientContext = await getPatientAiContext(userId);
  const starterMessage = await generateEntryStarterMessage(patientContext);

  const updatedWithStarter = await appendMessageToEntry(
    String(created._id),
    "assistant",
    starterMessage
  );

  if (!updatedWithStarter) {
    return mapEntryToApi(created.toObject());
  }

  return mapEntryToApi(updatedWithStarter.toObject());
};

export const getUserEntries = async (userId: string) => {
  const entries = await findEntriesByUserId(userId);
  return entries.map((entry) => mapEntryToApi(entry));
};

export const getUserEntryByDate = async (userId: string, entryDate: string) => {
  const entry = await findEntryByDate(userId, entryDate);

  if (!entry) {
    return null;
  }

  return mapEntryToApi(entry);
};

export const addMessageToEntrySession = async (
  entryId: string,
  sender: "user" | "assistant",
  text: string
) => {
  const updated = await appendMessageToEntry(entryId, sender, text);

  if (!updated) {
    throw new Error("Entry not found");
  }

  return mapEntryToApi(updated.toObject());
};

export const updateEntrySessionFields = async (
  entryId: string,
  values: {
    painLevel?: number | null;
    fatigue?: number | null;
    mobility?: number | null;
    confidence?: number | null;
    notes?: string | null;
    status?: "in_progress" | "completed";
  }
) => {
  const updated = await updateEntryStructuredFields(entryId, values);

  if (!updated) {
    throw new Error("Entry not found");
  }

  return mapEntryToApi(updated.toObject());
};
