import type { AppRole, AccountType, AccountStatus } from "./auth";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: number | null;
  dateOfBirth: Date | null;
  role: AppRole;
  isAdmin: boolean;
  isActive: boolean;
  createdAt: Date;
};

export type ApiUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: AppRole[];
  accountStatus: AccountStatus;
  injury?: string | null;
  recoveryStatus?: string | null;
  createdAt: string;
};

export type ApiCurrentUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  accountType: AccountType;
  roles: AppRole[];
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
  affectedSide?: string | null;
  recoveryStatus?: string | null;
  wellbeingRemindersEnabled?: boolean;
  reminderWindowFrom?: string;
  reminderWindowTo?: string;
  appointmentNotifications?: boolean;
  themeMode?: "light" | "dark" | "system";
  reduceMotion?: boolean;
  largerText?: boolean;
  highContrastMode?: boolean;
  largerTapTargets?: boolean;
  doNotDisturb?: boolean;
};

export type CurrentUserResponse = {
  data?: ApiCurrentUser;
  message?: string;
};

export type UserTableRow = {
  id: string;
  name: string;
  email: string;
  injury: string;
  recoveryStatus: string;
  accountStatus: string;
  roles: string;
};

export type PersonalInfoFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  dateOfBirth: Date | null;
};

export type PhysioClient = ApiUser & {
  injury?: string;
  injuryDate?: string | null;
  operationDate?: string | null;
  physiotherapistId?: string | null;
  phase?: string | null;
  affectedSide?: string | null;
};

export type AddNewUserFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  role: "Patient" | "Physiotherapist" | "Admin";
  isAdmin: boolean;
  accountStatus: "Active";
  temporaryPassword: string;
};

export type AddNewUserModalFormValues = {
  firstName: string
  lastName: string
  email: string
  temporaryPassword: string
  isPatient: boolean
  isPhysiotherapist: boolean
  isAdminAccess: boolean
}

export type CurrentClientsResponse = {
  data?: ApiUser[];
  message?: string;
};

export type CurrentUserApiResponse = {
  data?: ApiCurrentUser;
  message?: string;
};

export type UserResponse = {
  data?: ApiUser;
  message?: string;
};

export type UsersResponse = {
  data?: ApiUser[];
  message?: string;
};

export type UserByIdResponse = {
  data?: ApiCurrentUser;
  message?: string;
};

export type CreateUserResponse = {
  data?: ApiCurrentUser;
  message?: string;
};

export type PhysiotherapistsResponse = {
  data?: Array<{
    id: string;
    fullName: string;
  }>;
  message?: string;
};

export type PhysiotherapistOption = {
  value: string;
  label: string;
};

export type AccountFormValues = {
  role: "Patient" | "Physiotherapist" | "Admin";
  isAdmin: boolean;
  accountStatus: "Active" | "Inactive" | "Suspended";
  memberSince: string | null;
  emergencyContactName: string;
  emergencyContactPhone: string;
};

export type ChangePasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};
