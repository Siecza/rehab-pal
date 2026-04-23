import bcrypt from "bcryptjs";
import {
  createUser,
  findAllUsers,
  findClientsByPhysiotherapistId,
  findPhysiotherapists,
  findUserByEmail,
  findUserById,
  findUserPasswordHashById,
  isClientAssignedToPhysiotherapist,
  updateUserAccountById,
  updateUserPasswordById,
  updateUserPersonalInfoById,
  updateUserPreferencesById,
  updateUserRehabInfoById,
  updateUserSettingsById,
} from "../dataAccess/userRepository";
import type { ChangePasswordInput, CreateUserInput, UpdateAccountInput, UpdatePersonalInfoInput, UpdatePreferencesInput, UpdateRehabInfoInput, UpdateSettingsInput } from "../types/user";
import { planTodayRemindersForUser } from "./reminderSchedulerService";

export const getAllUsers = async () => {
  return findAllUsers();
};

export const getUserById = async (id: string) => {
  return findUserById(id);
};

export const getCurrentUserById = async (userId: string) => {
  return findUserById(userId);
};

export const updateCurrentUserPersonalInfo = async (
  userId: string,
  data: UpdatePersonalInfoInput
) => {
  return updateUserPersonalInfoById(userId, data);
};

export const getPhysiotherapistOptions = async () => {
  return findPhysiotherapists();
};

export const updateCurrentUserRehabInfo = async (
  userId: string,
  data: UpdateRehabInfoInput
) => {
  return updateUserRehabInfoById(userId, data);
};

export const updateUserPersonalInfoByIdService = async (
  userId: string,
  data: UpdatePersonalInfoInput
) => {
  return updateUserPersonalInfoById(userId, data);
};

export const updateUserRehabInfoByIdService = async (
  userId: string,
  data: UpdateRehabInfoInput
) => {
  return updateUserRehabInfoById(userId, data);
};

export const updateCurrentUserPreferences = async (
  userId: string,
  data: UpdatePreferencesInput
) => {
  const updatedUser = await updateUserPreferencesById(userId, data);

  if (!updatedUser) {
    return null;
  }

  if (updatedUser.roles.includes("patient")) {
    await planTodayRemindersForUser(userId);
  }

  return updatedUser;
};

export const updateUserPreferencesByIdService = async (
  userId: string,
  data: UpdatePreferencesInput
) => {
  const updatedUser = await updateUserPreferencesById(userId, data);

  if (!updatedUser) {
    return null;
  }

  if (updatedUser.roles.includes("patient")) {
    await planTodayRemindersForUser(userId);
  }

  return updatedUser;
};

export const updateUserAccountByIdService = async (
  userId: string,
  data: UpdateAccountInput
) => {
  return updateUserAccountById(userId, data);
};

export const changeCurrentUserPassword = async (
  userId: string,
  data: ChangePasswordInput
) => {
  const user = await findUserPasswordHashById(userId);

  if (!user?.passwordHash) {
    return null;
  }

  const currentPasswordMatches = await bcrypt.compare(
    data.currentPassword ?? "",
    user.passwordHash
  );

  if (!currentPasswordMatches) {
    throw new Error("Current password is incorrect");
  }

  const passwordHash = await bcrypt.hash(data.newPassword, 10);

  return updateUserPasswordById(userId, passwordHash);
};

export const changeUserPasswordByIdService = async (
  userId: string,
  data: ChangePasswordInput
) => {
  const passwordHash = await bcrypt.hash(data.newPassword, 10);
  return updateUserPasswordById(userId, passwordHash);
};

export const updateCurrentUserSettings = async (
  userId: string,
  data: UpdateSettingsInput
) => {
  return updateUserSettingsById(userId, data);
};

export const createNewUser = async (
  data: Omit<CreateUserInput, "password"> & { password: string }
) => {
  const existingUser = await findUserByEmail(data.email);

  if (existingUser) {
    throw new Error("A user with this email already exists.");
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  const createdUser = await createUser({
    ...data,
    password: passwordHash,
  });

  return findUserById(String(createdUser._id));
};

export const getClientsForPhysiotherapist = async (physiotherapistId: string) => {
  return findClientsByPhysiotherapistId(physiotherapistId);
};

export const canPhysiotherapistAccessClient = async (
  userId: string,
  physiotherapistId: string
) => {
  return isClientAssignedToPhysiotherapist(userId, physiotherapistId);
};