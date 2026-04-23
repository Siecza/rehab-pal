import { Types } from "mongoose";
import { UserModel } from "../models/User";
import type { CreateUserInput, UpdateAccountInput, UpdatePersonalInfoInput, UpdatePreferencesInput, UpdateRehabInfoInput, UpdateSettingsInput } from "../types/user";

export const findAllUsers = async () => {
  return UserModel.find()
    .select("firstName lastName email injury recoveryStatus accountStatus roles")
    .sort({ createdAt: -1 })
    .lean();
};

export const findUserById = async (id: string) => {
  if (!Types.ObjectId.isValid(id)) {
    return null;
  }

  return UserModel.findById(id).select("-passwordHash").lean();
};

export const updateUserPersonalInfoById = async (
  userId: string,
  data: UpdatePersonalInfoInput
) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  return UserModel.findByIdAndUpdate(
    userId,
    {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.toLowerCase().trim(),
      phone: data.phone ?? null,
      dateOfBirth: data.dateOfBirth ?? null,
    },
    {
      returnDocument: 'after',
      runValidators: true,
    }
  )
    .select("-passwordHash")
    .lean();
};

export const findPhysiotherapists = async () => {
  const users = await UserModel.find({
    roles: "physio",
    accountStatus: "active",
  })
    .select("firstName lastName")
    .sort({ firstName: 1, lastName: 1 })
    .lean();

  return users.map((user) => ({
    id: String(user._id),
    fullName: `${user.firstName} ${user.lastName}`,
  }));
};

export const updateUserRehabInfoById = async (
  userId: string,
  data: UpdateRehabInfoInput
) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  return UserModel.findByIdAndUpdate(
    userId,
    {
      injury: data.injury.trim(),
      injuryDate: data.injuryDate ?? null,
      operationDate: data.operationDate ?? null,
      physiotherapistId: data.physiotherapistId ?? null,
      phase: data.phase?.trim() ?? "",
      affectedSide: data.affectedSide ?? null,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )
    .select("-passwordHash")
    .lean();
};

export const updateUserPreferencesById = async (
  userId: string,
  data: UpdatePreferencesInput
) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  return UserModel.findByIdAndUpdate(
    userId,
    {
      wellbeingRemindersEnabled: data.wellbeingRemindersEnabled,
      reminderWindowFrom: data.reminderWindowFrom,
      reminderWindowTo: data.reminderWindowTo,
      appointmentNotifications: data.appointmentNotifications,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )
    .select("-passwordHash")
    .lean();
};

export const updateUserAccountById = async (
  userId: string,
  data: UpdateAccountInput
) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  let roles: ("patient" | "physio" | "admin")[] = [];
  let accountType: "patient" | "staff" = "patient";

  if (data.role === "Patient") {
    roles = ["patient"];
    accountType = "patient";
  } else if (data.role === "Physiotherapist") {
    roles = data.isAdmin ? ["physio", "admin"] : ["physio"];
    accountType = "staff";
  } else if (data.role === "Admin") {
    roles = ["admin"];
    accountType = "staff";
  }

  const accountStatus =
    data.accountStatus === "Active"
      ? "active"
      : data.accountStatus === "Inactive"
        ? "inactive"
        : "suspended";

  return UserModel.findByIdAndUpdate(
    userId,
    {
      roles,
      accountType,
      accountStatus,
      emergencyContactName: data.emergencyContactName.trim(),
      emergencyContactPhone: data.emergencyContactPhone.trim(),
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )
    .select("-passwordHash")
    .lean();
};

export const findUserPasswordHashById = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  return UserModel.findById(userId).select("passwordHash").lean();
};

export const updateUserPasswordById = async (
  userId: string,
  passwordHash: string
) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  return UserModel.findByIdAndUpdate(
    userId,
    {
      passwordHash,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )
    .select("-passwordHash")
    .lean();
};

export const updateUserSettingsById = async (
  userId: string,
  data: UpdateSettingsInput
) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  return UserModel.findByIdAndUpdate(
    userId,
    {
      themeMode: data.themeMode,
      reduceMotion: data.reduceMotion,
      largerText: data.largerText,
      highContrastMode: data.highContrastMode,
      largerTapTargets: data.largerTapTargets,
      doNotDisturb: data.doNotDisturb,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )
    .select("-passwordHash")
    .lean();
};

export const findUserByEmail = async (email: string) => {
  return UserModel.findOne({
    email: email.toLowerCase().trim(),
  })
    .select("_id email")
    .lean();
};

export const createUser = async (data: CreateUserInput) => {
  return UserModel.create({
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.toLowerCase().trim(),
    passwordHash: data.password,
    accountType: data.accountType,
    roles: data.roles,
    accountStatus: data.accountStatus,
  });
};

export const findClientsByPhysiotherapistId = async (physiotherapistId: string) => {
  if (!Types.ObjectId.isValid(physiotherapistId)) {
    return [];
  }

  return UserModel.find({
    roles: "patient",
    physiotherapistId: new Types.ObjectId(physiotherapistId),
  })
  .select(`
    firstName
    lastName
    email
    injury
    injuryDate
    operationDate
    phase
    affectedSide
    recoveryStatus
    accountStatus
    roles
    physiotherapistId
  `)
    .sort({ createdAt: -1 })
    .lean();
};

export const isClientAssignedToPhysiotherapist = async (
  userId: string,
  physiotherapistId: string
) => {
  if (!Types.ObjectId.isValid(userId) || !Types.ObjectId.isValid(physiotherapistId)) {
    return false;
  }

  const client = await UserModel.findOne({
    _id: new Types.ObjectId(userId),
    roles: "patient",
    physiotherapistId: new Types.ObjectId(physiotherapistId),
  })
    .select("_id")
    .lean();

  return Boolean(client);
};

export const findUserWellbeingReminderPreferencesById = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  return UserModel.findById(userId)
    .select(
      "roles wellbeingRemindersEnabled reminderWindowFrom reminderWindowTo"
    )
    .lean();
};

export const findPatientsForWellbeingReminders = async () => {
  return UserModel.find({
    roles: "patient",
    wellbeingRemindersEnabled: true,
  })
    .select("_id roles wellbeingRemindersEnabled reminderWindowFrom reminderWindowTo")
    .lean();
};

export const getUserAppointmentNotificationPreference = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) return null;

  return UserModel.findById(userId)
    .select("appointmentNotifications")
    .lean();
};