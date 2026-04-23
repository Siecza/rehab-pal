import type { RehabFormValues } from "./rehab";
import type { AccountFormValues, PersonalInfoFormValues } from "./user";

export type ProfileItem = {
  label: string;
  value: string;
};

export type UserPreferencesViewValues = {
  wellbeingRemindersEnabled: boolean;
  reminderWindowFrom: string;
  reminderWindowTo: string;
  appointmentNotifications: boolean;
};

export type PreferencesFormValues = {
  wellbeingRemindersEnabled: boolean;
  reminderWindowFrom: string;
  reminderWindowTo: string;
  appointmentNotifications: boolean;
};

export type ProfileViewContext =
  | "self"
  | "admin_managing_user"
  | "physio_managing_client";

export type UserProfilePermissions = {
  canViewPersonalInfo: boolean;
  canEditPersonalInfo: boolean;

  canViewRehabInfo: boolean;
  canEditRehabInfo: boolean;
  canViewInjuryHistory: boolean;

  canViewPreferences: boolean;
  canEditPreferences: boolean;
  canEditOnlyappointmentNotifications: boolean;

  canViewAccount: boolean;
  canEditAccount: boolean;

  canChangePassword: boolean;
  requireCurrentPasswordForPasswordChange: boolean;
};

export type UserProfileViewData = {
  userId: string;
  header: {
    fullName: string;
    subtitle: string;
  };
  personalInfo: {
    title: string;
    items: ProfileItem[];
    formValues: PersonalInfoFormValues;
  };
  rehabInfo: {
    title: string;
    values: RehabFormValues;
  };
  preferences: {
    title: string;
    values: UserPreferencesViewValues;
  };
  account: {
    title: string;
    values: AccountFormValues;
  };
};
