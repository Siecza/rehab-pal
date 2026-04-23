import type { AddNewUserFormValues } from "../../../../shared/types";

export type AddNewUserModalFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  temporaryPassword: string;
  isPatient: boolean;
  isPhysiotherapist: boolean;
  isAdminAccess: boolean;
};

export const buildAddUserModalValues = (): AddNewUserModalFormValues => ({
  firstName: "",
  lastName: "",
  email: "",
  temporaryPassword: "",
  isPatient: true,
  isPhysiotherapist: false,
  isAdminAccess: false,
});

export const buildAddUserSubmitValues = (
  values: AddNewUserModalFormValues
): AddNewUserFormValues => {
  if (values.isPatient) {
    return {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      temporaryPassword: values.temporaryPassword.trim(),
      role: "Patient",
      isAdmin: false,
      accountStatus: "Active",
    };
  }

  if (values.isPhysiotherapist) {
    return {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      temporaryPassword: values.temporaryPassword.trim(),
      role: "Physiotherapist",
      isAdmin: values.isAdminAccess,
      accountStatus: "Active",
    };
  }

  return {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    temporaryPassword: values.temporaryPassword.trim(),
    role: "Admin",
    isAdmin: true,
    accountStatus: "Active",
  };
};
