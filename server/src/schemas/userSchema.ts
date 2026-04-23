import { z } from "zod";

export const updatePersonalInfoSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.coerce.number({
    error: "Phone must be a number",
  }),
  dateOfBirth: z.preprocess((value) => {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    if (value instanceof Date) {
      return value;
    }

    if (typeof value === "string") {
      const parsed = new Date(value);
      return Number.isNaN(parsed.getTime()) ? undefined : parsed;
    }

    return undefined;
  }, z.date().nullable().optional()),
});

export type UpdatePersonalInfoSchema = z.infer<typeof updatePersonalInfoSchema>;

export const updateRehabInfoSchema = z.object({
  injury: z.string().trim().min(1, "Injury is required"),
  injuryDate: z.preprocess((value) => {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    if (value instanceof Date) {
      return value;
    }

    if (typeof value === "string") {
      const parsed = new Date(value);
      return Number.isNaN(parsed.getTime()) ? undefined : parsed;
    }

    return undefined;
  }, z.date().nullable()),
  operationDate: z.preprocess((value) => {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    if (value instanceof Date) {
      return value;
    }

    if (typeof value === "string") {
      const parsed = new Date(value);
      return Number.isNaN(parsed.getTime()) ? undefined : parsed;
    }

    return undefined;
  }, z.date().nullable()),
  physiotherapistId: z.string().trim().nullable(),
  phase: z.string().trim().nullable(),
  affectedSide: z.enum(["left", "right"]).nullable(),
});

export type UpdateRehabInfoSchema = z.infer<typeof updateRehabInfoSchema>;

const getMinutesFromTime = (time: string) => {
  const parts = time.split(":");

  if (parts.length !== 2) {
    return null;
  }

  const hour = Number(parts[0]);
  const minute = Number(parts[1]);

  if (Number.isNaN(hour) || Number.isNaN(minute)) {
    return null;
  }

  return hour * 60 + minute;
};

export const updatePreferencesSchema = z
  .object({
    wellbeingRemindersEnabled: z.boolean(),
    reminderWindowFrom: z
      .string()
      .trim()
      .min(1, "Reminder start time is required"),
    reminderWindowTo: z.string().trim().min(1, "Reminder end time is required"),
    appointmentNotifications: z.boolean(),
  })
  .refine(
    (data) => {
      if (!data.wellbeingRemindersEnabled) return true;

      const from = getMinutesFromTime(data.reminderWindowFrom);
      const to = getMinutesFromTime(data.reminderWindowTo);

      if (from === null || to === null) {
        return false;
      }

      return to > from;
    },
    {
      message: "End time must be later than start time",
      path: ["reminderWindowTo"],
    }
  )
  .refine(
    (data) => {
      if (!data.wellbeingRemindersEnabled) return true;

      const from = getMinutesFromTime(data.reminderWindowFrom);
      const to = getMinutesFromTime(data.reminderWindowTo);

      if (from === null || to === null) {
        return false;
      }

      return to - from >= 60;
    },
    {
      message: "Reminder window must be at least 1 hour",
      path: ["reminderWindowTo"],
    }
  );

export type UpdatePreferencesSchema = z.infer<typeof updatePreferencesSchema>;

export const updateAccountSchema = z.object({
  role: z.enum(["Patient", "Physiotherapist", "Admin"]),
  isAdmin: z.boolean(),
  accountStatus: z.enum(["Active", "Inactive", "Suspended"]),
  emergencyContactName: z.string().trim(),
  emergencyContactPhone: z.string().trim(),
});

export type UpdateAccountSchema = z.infer<typeof updateAccountSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().trim().optional(),
    newPassword: z
      .string()
      .trim()
      .min(8, "New password must be at least 8 characters"),
    confirmPassword: z.string().trim().min(1, "Please confirm the password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;

export const updateSettingsSchema = z.object({
  themeMode: z.enum(["light", "dark", "system"]),
  reduceMotion: z.boolean(),
  largerText: z.boolean(),
  highContrastMode: z.boolean(),
  largerTapTargets: z.boolean(),
  doNotDisturb: z.boolean(),
});

export type UpdateSettingsSchema = z.infer<typeof updateSettingsSchema>;

export const createUserSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Valid email is required"),
  password: z.string().trim().min(8, "Password must be at least 8 characters"),
  role: z.enum(["Patient", "Physiotherapist", "Admin"]),
  isAdmin: z.boolean(),
});

export type CreateUserSchema = z.infer<typeof createUserSchema>;

export const userIdParamsSchema = z.object({
  id: z.string().trim().min(1, "User id is required"),
});

export type UserIdParamsSchema = z.infer<typeof userIdParamsSchema>;