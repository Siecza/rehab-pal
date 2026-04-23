import type {
  AccountStatus,
  AccountType,
  AffectedSide,
  RecoveryStatus,
  Role,
} from "../constants/userConstants";

export type ApiUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: Role[];
  accountStatus: AccountStatus;
  injury?: string | null;
  recoveryStatus?: RecoveryStatus | null;
  createdAt: string;
};

export type ApiCurrentUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  accountType: AccountType;
  roles: Role[];
  accountStatus: AccountStatus;
  memberSince?: string;
  createdAt: string;
  phone?: number | null;
  dateOfBirth?: string | null;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  injury?: string;
  injuryDate?: string | null;
  operationDate?: string | null;
  physiotherapistId?: string | null;
  phase?: string | null;
  affectedSide?: AffectedSide | null;
  recoveryStatus?: RecoveryStatus | null;
  wellbeingRemindersEnabled?: boolean;
  reminderWindowFrom?: string;
  reminderWindowTo?: string;
  appointmentNotifications?: boolean;
};

export type UserListItem = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  injury: string;
  recoveryStatus: RecoveryStatus | null;
  accountStatus: AccountStatus;
  roles: Role[];
};

export type UpdatePersonalInfoInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  dateOfBirth?: Date | null;
};

export type PhysiotherapistOption = {
  id: string;
  fullName: string;
};

export type UpdateRehabInfoInput = {
  injury: string;
  injuryDate: Date | null;
  operationDate: Date | null;
  physiotherapistId: string | null;
  phase: string | null;
  affectedSide: "left" | "right" | null;
};

export type UpdatePreferencesInput = {
  wellbeingRemindersEnabled: boolean;
  reminderWindowFrom: string;
  reminderWindowTo: string;
  appointmentNotifications: boolean;
};

export type UpdateAccountInput = {
  role: "Patient" | "Physiotherapist" | "Admin";
  isAdmin: boolean;
  accountStatus: "Active" | "Inactive" | "Suspended";
  emergencyContactName: string;
  emergencyContactPhone: string;
};

export type ChangePasswordInput = {
  currentPassword?: string;
  newPassword: string;
};

export type UpdateSettingsInput = {
  themeMode: 'light' | 'dark' | 'system';
  reduceMotion: boolean;
  largerText: boolean;
  highContrastMode: boolean;
  largerTapTargets: boolean;
  doNotDisturb: boolean;
};

export type CreateUserInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  accountType: "patient" | "staff";
  roles: ("patient" | "physio" | "admin")[];
  accountStatus: "active";
};