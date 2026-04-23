import type { Request, Response } from "express";
import { API_ERRORS, API_MESSAGES } from "../constants/apiConstants";
import {
  getCurrentUserAppointments,
  createNewAppointment,
  cancelExistingAppointment,
  rescheduleExistingAppointment,
  updateAppointmentDetails,
  getPracticeAppointments,
  completeAppointmentById,
} from "../services/appointmentService";
import {
  cancelAppointmentSchema,
  createAppointmentSchema,
  rescheduleAppointmentSchema,
  updateAppointmentDetailsSchema,
  updateAppointmentSchema,
} from "../schemas/appointmentSchema";

export const getCurrentAppointments = async (_req: Request, res: Response) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("patient") && !sessionRoles.includes("physio")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const appointments = await getCurrentUserAppointments(
      sessionUserId,
      sessionRoles
    );

    return res.status(200).json({
      data: appointments,
    });
  } catch (error) {
    console.error("getCurrentAppointments error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_APPOINTMENTS_FAILED,
    });
  }
};

export const createAppointmentController = async (
  req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = createAppointmentSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const appointment = await createNewAppointment(
      sessionUserId,
      sessionRoles,
      {
        patientId: parsed.data.patientId,
        physiotherapistId: parsed.data.physiotherapistId,
        date: parsed.data.date,
        time: parsed.data.time,
        durationMinutes: parsed.data.durationMinutes,
        type: parsed.data.type,
        notes: parsed.data.notes ?? null,
      }
    );

    return res.status(201).json({
      data: appointment,
    });
  } catch (error) {
    console.error("createAppointmentController error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.CREATE_APPOINTMENT_FAILED;

    const statusCode =
      message === "Unauthorised"
        ? 403
        : message ===
          "This physiotherapist already has an overlapping appointment."
        ? 400
        : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};

export const updateAppointmentController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];
    const { id } = req.params;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updateAppointmentSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const appointment = await rescheduleExistingAppointment(
      id,
      sessionUserId,
      sessionRoles,
      {
        date: parsed.data.date,
        time: parsed.data.time,
        durationMinutes: parsed.data.durationMinutes,
        type: parsed.data.type,
        notes: parsed.data.notes ?? null,
      }
    );

    return res.status(200).json({
      data: appointment,
    });
  } catch (error) {
    console.error("updateAppointmentController error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.UPDATE_APPOINTMENT_FAILED;;

    const statusCode =
      message === "Unauthorised"
        ? 403
        : message === API_MESSAGES.APPOINTMENT_NOT_FOUND
        ? 404
        : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};

export const cancelAppointmentController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];
    const { id } = req.params;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = cancelAppointmentSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const appointment = await cancelExistingAppointment(
      id,
      sessionUserId,
      sessionRoles,
      parsed.data.notes ?? null
    );

    return res.status(200).json({
      data: appointment,
    });
  } catch (error) {
    console.error("cancelAppointmentController error:", error);

    const message =
      error instanceof Error ? error.message : API_ERRORS.CANCEL_APPOINTMENT_FAILED;

    const statusCode =
      message === "Unauthorised"
        ? 403
        : message === API_MESSAGES.APPOINTMENT_NOT_FOUND
        ? 404
        : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};

export const updateAppointmentDetailsController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];
    const { id } = req.params;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("physio") && !sessionRoles.includes("admin")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = updateAppointmentDetailsSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const updated = await updateAppointmentDetails(id, {
      type: parsed.data.type,
      notes: parsed.data.notes ?? null,
    });

    if (!updated) {
      return res.status(404).json({
        message: API_MESSAGES.APPOINTMENT_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updated,
    });
  } catch (error) {
    console.error("updateAppointmentDetails error:", error);

    return res.status(500).json({
      message: API_ERRORS.UPDATE_APPOINTMENT_FAILED,
    });
  }
};

export const rescheduleAppointmentController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];
    const { id } = req.params;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const parsed = rescheduleAppointmentSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const appointment = await rescheduleExistingAppointment(
      id,
      sessionUserId,
      sessionRoles,
      {
        date: parsed.data.date,
        time: parsed.data.time,
        durationMinutes: parsed.data.durationMinutes,
        type: parsed.data.type,
        notes: parsed.data.notes ?? null,
      }
    );

    return res.status(200).json({
      data: appointment,
    });
  } catch (error) {
    console.error("rescheduleAppointmentController error:", error);

    const message =
      error instanceof Error
        ? error.message
        : API_ERRORS.RESCHEDULE_APPOINTMENT_FAILED;

    const statusCode =
      message === "Unauthorised"
        ? 403
        : message === API_MESSAGES.APPOINTMENT_NOT_FOUND
        ? 404
        : message ===
          "This physiotherapist already has an overlapping appointment."
        ? 400
        : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};

export const getPracticeAppointmentsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const appointments = await getPracticeAppointments(sessionRoles);

    return res.status(200).json({
      data: appointments,
    });
  } catch (error) {
    console.error("getPracticeAppointmentsController error:", error);

    const message =
      error instanceof Error
        ? error.message
        : API_ERRORS.FETCH_PRACTICE_APPOINTMENTS_FAILED;

    const statusCode = message === "Unauthorised" ? 403 : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};

export const completeAppointmentController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];
    const { id } = req.params;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("physio") && !sessionRoles.includes("admin")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const updatedAppointment = await completeAppointmentById(id);

    if (!updatedAppointment) {
      return res.status(404).json({
        message: API_MESSAGES.APPOINTMENT_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedAppointment,
    });
  } catch (error) {
    console.error("completeAppointmentController error:", error);

    return res.status(500).json({
      message: API_ERRORS.COMPLETE_APPOINTMENT_FAILED,
    });
  }
};
