import { Router } from "express";
import {
  cancelAppointmentController,
  completeAppointmentController,
  createAppointmentController,
  getCurrentAppointments,
  getPracticeAppointmentsController,
  rescheduleAppointmentController,
  updateAppointmentController,
  updateAppointmentDetailsController,
} from "../controllers/appointmentController";

const router = Router();

router.get("/current", getCurrentAppointments);
router.get('/practice', getPracticeAppointmentsController)
router.post("/", createAppointmentController);
router.put("/:id", updateAppointmentController);
router.put('/:id/details', updateAppointmentDetailsController)
router.put('/:id/reschedule', rescheduleAppointmentController)
router.put('/:id/complete', completeAppointmentController)
router.put("/:id/cancel", cancelAppointmentController);

export default router;