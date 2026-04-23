import type { AccountType, Role } from "../constants/userConstants";

export type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  accountType: AccountType;
  roles: Role[];
  isAdmin: boolean;
  isActive: boolean;
};