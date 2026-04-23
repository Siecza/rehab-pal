import type { RehabFormValues } from "../../types/rehab";
import type { AccountFormValues, ApiCurrentUser } from "../../types/user";
import type { UserProfileViewData } from "../../types/profile";

export function buildProfileViewData(
  user: ApiCurrentUser
): UserProfileViewData {
  const fullName = `${user.firstName} ${user.lastName}`;

  const rehabValues: RehabFormValues = {
    injury: user.injury ?? "",
    injuryDate: user.injuryDate ? new Date(user.injuryDate) : null,
    operationDate: user.operationDate ? new Date(user.operationDate) : null,
    noOperation: !user.operationDate,
    physiotherapist: user.physiotherapistId ?? "",
    phase: user.phase ?? "",
    affectedSide:
      user.affectedSide === "left" || user.affectedSide === "right"
        ? user.affectedSide
        : null,
    noAffectedSide: !user.affectedSide,
  };

  const accountRole: "Patient" | "Physiotherapist" | "Admin" =
    user.roles.includes("physio")
      ? "Physiotherapist"
      : user.roles.includes("admin")
      ? "Admin"
      : "Patient";

  const accountStatus = (user.accountStatus.charAt(0).toUpperCase() +
    user.accountStatus.slice(1)) as "Active" | "Inactive" | "Suspended";

  const accountValues: AccountFormValues = {
    role: accountRole,
    isAdmin: user.roles.includes("admin"),
    accountStatus,
    memberSince: user.memberSince ?? user.createdAt ?? "",
    emergencyContactName: user.emergencyContactName ?? "",
    emergencyContactPhone: user.emergencyContactPhone ?? "",
  };
  return {
    userId: user._id,
    header: {
      fullName,
      subtitle:
        user.injury && user.phase
          ? `${user.injury} • ${user.phase}`
          : "Recovery profile",
    },
    personalInfo: {
      title: "Personal Information",
      items: [
        { label: "Full Name", value: fullName },
        { label: "Email", value: user.email },
        {
          label: "Phone",
          value:
            user.phone !== null && user.phone !== undefined
              ? String(user.phone)
              : "Not set",
        },
        {
          label: "Date of Birth",
          value: user.dateOfBirth
            ? new Date(user.dateOfBirth).toLocaleDateString("en-GB")
            : "Not set",
        },
      ],
      formValues: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone ?? 0,
        dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth) : null,
      },
    },
    rehabInfo: {
      title: "Rehab Information",
      values: rehabValues,
    },
    preferences: {
      title: "Preferences",
      values: {
        wellbeingRemindersEnabled: user.wellbeingRemindersEnabled ?? false,
        reminderWindowFrom: user.reminderWindowFrom ?? "09:00",
        reminderWindowTo: user.reminderWindowTo ?? "21:00",
        appointmentNotifications: user.appointmentNotifications ?? false,
      },
    },
    account: {
      title: "Account",
      values: accountValues,
    },
  };
}
