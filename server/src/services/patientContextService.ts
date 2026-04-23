import dayjs from "dayjs";
import { UserModel } from "../models/User";
import type { EntryPatientContext } from "./aiService";

export const getRecoveryStatusLabel = (
  injuryDate: Date | string | null | undefined,
  operationDate: Date | string | null | undefined
) => {
  const baseDate = operationDate || injuryDate;

  if (!baseDate) {
    return null;
  }

  const start = dayjs(baseDate);

  if (!start.isValid()) {
    return null;
  }

  const diffDays = Math.max(0, dayjs().diff(start, "day"));
  const week = Math.floor(diffDays / 7) + 1;

  if (operationDate) {
    return `Week ${week} after operation`;
  }

  return `Week ${week} from injury`;
};

export const getPatientAiContext = async (
  userId: string
): Promise<EntryPatientContext> => {
  const user = await UserModel.findById(userId).populate(
    "physiotherapistId",
    "firstName lastName"
  );

  if (!user) {
    return {
      firstName: null,
      injury: null,
      phase: null,
      recoveryStatusLabel: null,
      physiotherapistName: null,
    };
  }

  const populatedPhysio = user.physiotherapistId as
    | { firstName?: string; lastName?: string }
    | null
    | undefined;

  const physioName = populatedPhysio
    ? `${populatedPhysio.firstName ?? ""} ${
        populatedPhysio.lastName ?? ""
      }`.trim()
    : null;

  return {
    firstName: user.firstName ?? null,
    injury: (user as { injury?: string | null }).injury ?? null,
    phase: (user as { phase?: string | null }).phase ?? null,
    recoveryStatusLabel: getRecoveryStatusLabel(
      (user as { injuryDate?: Date | string | null }).injuryDate,
      (user as { operationDate?: Date | string | null }).operationDate
    ),
    physiotherapistName: physioName || null,
  };
};
