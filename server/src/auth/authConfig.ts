import { UserModel } from "../models/User";
import type { ExpressAuthConfig } from "@auth/express";
import type { AuthUser } from "../types/auth";
import Credentials from "@auth/express/providers/credentials";
import bcrypt from "bcryptjs";

const authSecret = process.env.AUTH_SECRET;

if (!authSecret) {
  throw new Error("AUTH_SECRET is missing from environment variables");
}

export const authConfig: ExpressAuthConfig = {
  secret: authSecret,
  trustHost: process.env.AUTH_TRUST_HOST === "true",
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = String(credentials.email).toLowerCase().trim();
        const password = String(credentials.password);

        const user = await UserModel.findOne({ email }).lean();

        if (!user || user.accountStatus !== "active") {
          return null;
        }

        const isValidPassword = await bcrypt.compare(password, user.passwordHash);

        if (!isValidPassword) {
          return null;
        }

        const authUser: AuthUser = {
          id: String(user._id),
          firstName: user.firstName,
          lastName: user.lastName,
          fullName: `${user.firstName} ${user.lastName}`,
          email: user.email,
          accountType: user.accountType,
          roles: user.roles,
          isAdmin: user.roles.includes("admin"),
          isActive: true,
        };

        return authUser;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const authUser = user as AuthUser;

        token.id = authUser.id;
        token.firstName = authUser.firstName;
        token.lastName = authUser.lastName;
        token.fullName = authUser.fullName;
        token.email = authUser.email;
        token.accountType = authUser.accountType;
        token.roles = authUser.roles;
        token.isAdmin = authUser.isAdmin;
        token.isActive = authUser.isActive;
      }

      return token;
    },

    async session({ session, token }) {
      session.user = {
        ...session.user,
        id: String(token.id),
        name: String(token.fullName),
        email: String(token.email),
        image: null,
        firstName: String(token.firstName),
        lastName: String(token.lastName),
        fullName: String(token.fullName),
        accountType: token.accountType as AuthUser["accountType"],
        roles: token.roles as AuthUser["roles"],
        isAdmin: Boolean(token.isAdmin),
        isActive: Boolean(token.isActive),
      } as typeof session.user & AuthUser;

      return session;
    },
  },
};