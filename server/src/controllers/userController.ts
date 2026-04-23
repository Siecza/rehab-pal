import type { Request, Response } from "express";
import { API_ERRORS, API_MESSAGES } from "../constants/apiConstants";
import {
  canPhysiotherapistAccessClient,
  changeCurrentUserPassword as changeCurrentUserPasswordService,
  changeUserPasswordByIdService,
  createNewUser,
  getAllUsers,
  getClientsForPhysiotherapist,
  getCurrentUserById,
  getPhysiotherapistOptions,
  getUserById,
  updateCurrentUserPersonalInfo as updateCurrentUserPersonalInfoService,
  updateCurrentUserPreferences as updateCurrentUserPreferencesService,
  updateCurrentUserRehabInfo as updateCurrentUserRehabInfoService,
  updateCurrentUserSettings as updateCurrentUserSettingsService,
  updateUserAccountByIdService,
  updateUserPersonalInfoByIdService,
  updateUserPreferencesByIdService,
  updateUserRehabInfoByIdService,
} from "../services/userService";
import {
  changePasswordSchema,
  createUserSchema,
  updateAccountSchema,
  updatePersonalInfoSchema,
  updatePreferencesSchema,
  updateRehabInfoSchema,
  updateSettingsSchema,
} from "../schemas/userSchema";

const canManageTargetUser = async (
  targetUserId: string,
  sessionUserId: string,
  sessionRoles: string[]
) => {
  const isAdmin = sessionRoles.includes("admin");
  const isPhysio = sessionRoles.includes("physio");

  if (isAdmin) {
    return true;
  }

  if (isPhysio) {
    return canPhysiotherapistAccessClient(targetUserId, sessionUserId);
  }

  return false;
};

export const getUsers = async (_req: Request, res: Response) => {
  try {
    const users = await getAllUsers();

    return res.status(200).json({
      data: users,
    });
  } catch (error) {
    console.error("getUsers error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_CLIENTS_FAILED,
    });
  }
};

export const getUserByIdController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const isAdmin = sessionRoles.includes("admin");
    const isPhysio = sessionRoles.includes("physio");

    if (!isAdmin && !isPhysio) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (isPhysio && !isAdmin) {
      const canAccess = await canPhysiotherapistAccessClient(id, sessionUserId);

      if (!canAccess) {
        return res.status(403).json({
          message: API_MESSAGES.UNAUTHORISED,
        });
      }
    }

    const user = await getUserById(id);

    if (!user) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: user,
    });
  } catch (error) {
    console.error("getUserById error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_USER_FAILED,
    });
  }
};

export const getCurrentUser = async (_req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const user = await getCurrentUserById(sessionUserId);

    if (!user) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: user,
    });
  } catch (error) {
    console.error("getCurrentUser error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_CURRENT_USER_FAILED,
    });
  }
};

export const updateCurrentUserPersonalInfo = async (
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

    const parsed = updatePersonalInfoSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateCurrentUserPersonalInfoService(
      sessionUserId,
      {
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        dateOfBirth: parsed.data.dateOfBirth ?? null,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateCurrentUserPersonalInfo error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const updateUserPersonalInfoById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const canManage = await canManageTargetUser(
      id,
      sessionUserId,
      sessionRoles
    );

    if (!canManage) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updatePersonalInfoSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateUserPersonalInfoByIdService(id, {
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      dateOfBirth: parsed.data.dateOfBirth ?? null,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateUserPersonalInfoById error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const getPhysiotherapists = async (_req: Request, res: Response) => {
  try {
    const physiotherapists = await getPhysiotherapistOptions();

    return res.status(200).json({
      data: physiotherapists,
    });
  } catch (error) {
    console.error("getPhysiotherapists error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_PHYSIOTHERAPISTS_FAILED,
    });
  }
};

export const updateCurrentUserRehabInfo = async (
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

    const parsed = updateRehabInfoSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateCurrentUserRehabInfoService(sessionUserId, {
      injury: parsed.data.injury,
      injuryDate: parsed.data.injuryDate ?? null,
      operationDate: parsed.data.operationDate ?? null,
      physiotherapistId: parsed.data.physiotherapistId ?? null,
      phase: parsed.data.phase ?? null,
      affectedSide: parsed.data.affectedSide ?? null,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateCurrentUserRehabInfo error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const updateUserRehabInfoById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const canManage = await canManageTargetUser(
      id,
      sessionUserId,
      sessionRoles
    );

    if (!canManage) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updateRehabInfoSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateUserRehabInfoByIdService(id, {
      injury: parsed.data.injury,
      injuryDate: parsed.data.injuryDate ?? null,
      operationDate: parsed.data.operationDate ?? null,
      physiotherapistId: parsed.data.physiotherapistId ?? null,
      phase: parsed.data.phase ?? null,
      affectedSide: parsed.data.affectedSide ?? null,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateUserRehabInfoById error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const updateCurrentUserPreferences = async (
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

    const parsed = updatePreferencesSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateCurrentUserPreferencesService(
      sessionUserId,
      {
        wellbeingRemindersEnabled: parsed.data.wellbeingRemindersEnabled,
        reminderWindowFrom: parsed.data.reminderWindowFrom,
        reminderWindowTo: parsed.data.reminderWindowTo,
        appointmentNotifications: parsed.data.appointmentNotifications,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateCurrentUserPreferences error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const updateUserPreferencesById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const canManage = await canManageTargetUser(
      id,
      sessionUserId,
      sessionRoles
    );

    if (!canManage) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updatePreferencesSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateUserPreferencesByIdService(id, {
      wellbeingRemindersEnabled: parsed.data.wellbeingRemindersEnabled,
      reminderWindowFrom: parsed.data.reminderWindowFrom,
      reminderWindowTo: parsed.data.reminderWindowTo,
      appointmentNotifications: parsed.data.appointmentNotifications,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateUserPreferencesById error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const updateUserAccountById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("admin")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updateAccountSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateUserAccountByIdService(id, {
      role: parsed.data.role,
      isAdmin: parsed.data.isAdmin,
      accountStatus: parsed.data.accountStatus,
      emergencyContactName: parsed.data.emergencyContactName,
      emergencyContactPhone: parsed.data.emergencyContactPhone,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateUserAccountById error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const updateCurrentUserAccount = async (req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("admin")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updateAccountSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateUserAccountByIdService(sessionUserId, {
      role: parsed.data.role,
      isAdmin: parsed.data.isAdmin,
      accountStatus: parsed.data.accountStatus,
      emergencyContactName: parsed.data.emergencyContactName,
      emergencyContactPhone: parsed.data.emergencyContactPhone,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateCurrentUserAccount error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const changeCurrentUserPassword = async (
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

    const parsed = changePasswordSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await changeCurrentUserPasswordService(sessionUserId, {
      ...(parsed.data.currentPassword
        ? { currentPassword: parsed.data.currentPassword }
        : {}),
      newPassword: parsed.data.newPassword,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("changeCurrentUserPassword error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.USER_UPDATE_FAILED;

    return res.status(500).json({
      message,
    });
  }
};

export const changeUserPasswordById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const canManage = await canManageTargetUser(
      id,
      sessionUserId,
      sessionRoles
    );

    if (!canManage) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = changePasswordSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await changeUserPasswordByIdService(id, {
      newPassword: parsed.data.newPassword,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("changeUserPasswordById error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.USER_UPDATE_FAILED;

    return res.status(500).json({
      message,
    });
  }
};

export const updateCurrentUserSettings = async (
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

    const parsed = updateSettingsSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updatedUser = await updateCurrentUserSettingsService(sessionUserId, {
      themeMode: parsed.data.themeMode,
      reduceMotion: parsed.data.reduceMotion,
      largerText: parsed.data.largerText,
      highContrastMode: parsed.data.highContrastMode,
      largerTapTargets: parsed.data.largerTapTargets,
      doNotDisturb: parsed.data.doNotDisturb,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: API_MESSAGES.USER_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedUser,
    });
  } catch (error) {
    console.error("updateCurrentUserSettings error:", error);

    return res.status(500).json({
      message: API_ERRORS.USER_UPDATE_FAILED,
    });
  }
};

export const createUserController = async (req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("admin")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = createUserSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    let accountType: "patient" | "staff" = "patient";
    let roles: ("patient" | "physio" | "admin")[] = [];

    if (parsed.data.role === "Patient") {
      accountType = "patient";
      roles = ["patient"];
    } else if (parsed.data.role === "Physiotherapist") {
      accountType = "staff";
      roles = parsed.data.isAdmin ? ["physio", "admin"] : ["physio"];
    } else {
      accountType = "staff";
      roles = ["admin"];
    }

    const createdUser = await createNewUser({
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      email: parsed.data.email,
      password: parsed.data.password,
      accountType,
      roles,
      accountStatus: "active",
    });

    if (!createdUser) {
      return res.status(500).json({
        message: API_ERRORS.CREATE_USER_FAILED,
      });
    }

    return res.status(201).json({
      data: createdUser,
    });
  } catch (error) {
    console.error("createUserController error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.CREATE_USER_FAILED;

    const statusCode =
      message === API_MESSAGES.EMAIL_ALREADY_EXISTS ? 400 : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};

export const getCurrentPhysioClients = async (_req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("physio")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const clients = await getClientsForPhysiotherapist(sessionUserId);

    return res.status(200).json({
      data: clients,
    });
  } catch (error) {
    console.error("getCurrentPhysioClients error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_CLIENTS_FAILED,
    });
  }
};
