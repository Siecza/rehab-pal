import mongoose, {
  Schema,
  type InferSchemaType,
  type HydratedDocument,
  type Model,
} from "mongoose";
import {
  ACCOUNT_TYPES,
  ROLES,
  ACCOUNT_STATUSES,
  AFFECTED_SIDES,
  RECOVERY_STATUSES,
  THEME_MODES,
} from "../constants/userConstants";

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },

    accountType: {
      type: String,
      enum: ACCOUNT_TYPES,
      required: true,
    },
    roles: {
      type: [
        {
          type: String,
          enum: ROLES,
        },
      ],
      required: true,
      default: [],
    },
    accountStatus: {
      type: String,
      enum: ACCOUNT_STATUSES,
      required: true,
      default: "active",
    },
    memberSince: {
      type: Date,
      required: true,
      default: Date.now,
    },

    phone: {
      type: Number,
      default: null,
    },
    dateOfBirth: {
      type: Date,
      default: null,
    },

    emergencyContactName: {
      type: String,
      trim: true,
      default: "",
    },
    emergencyContactPhone: {
      type: String,
      trim: true,
      default: "",
    },

    injury: {
      type: String,
      trim: true,
      default: "",
    },
    injuryDate: {
      type: Date,
      default: null,
    },
    operationDate: {
      type: Date,
      default: null,
    },
    physiotherapistId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    phase: {
      type: String,
      trim: true,
      default: "",
    },
    affectedSide: {
      type: String,
      enum: AFFECTED_SIDES,
      default: null,
    },
    recoveryStatus: {
      type: String,
      enum: RECOVERY_STATUSES,
      default: null,
    },

    wellbeingRemindersEnabled: {
      type: Boolean,
      default: true,
    },
    pushNotifications: {
      type: Boolean,
      default: true,
    },
    emailReminders: {
      type: Boolean,
      default: false,
    },
    reminderWindowFrom: {
      type: String,
      default: "09:00",
    },
    reminderWindowTo: {
      type: String,
      default: "21:00",
    },
    appointmentNotifications: {
      type: Boolean,
      default: true,
    },
    themeMode: {
      type: String,
      enum: THEME_MODES,
      default: "system",
    },
    reduceMotion: {
      type: Boolean,
      default: false,
    },
    compactLayout: {
      type: Boolean,
      default: false,
    },
    largerText: {
      type: Boolean,
      default: false,
    },
    highContrastMode: {
      type: Boolean,
      default: false,
    },
    largerTapTargets: {
      type: Boolean,
      default: false,
    },
    screenReaderSupport: {
      type: Boolean,
      default: false,
    },
    desktopNotifications: {
      type: Boolean,
      default: true,
    },
    notificationSounds: {
      type: Boolean,
      default: true,
    },
    doNotDisturb: {
      type: Boolean,
      default: false,
    },
    usageAnalytics: {
      type: Boolean,
      default: true,
    },
    dataSharing: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ roles: 1 });
userSchema.index({ physiotherapistId: 1 });

export type User = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<User>;
type UserModelType = Model<User>;

export const UserModel =
  (mongoose.models.User as UserModelType) ||
  mongoose.model<User>("User", userSchema);