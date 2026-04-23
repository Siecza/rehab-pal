import { Router } from "express";
import {
  clearCurrentUserNotifications,
  createCurrentUserWellbeingReminder,
  getCurrentUserNotifications,
  getCurrentUserUnreadNotificationCount,
  markCurrentUserNotificationAsRead,
} from "../controllers/notificationController";

const router = Router();

router.get("/", getCurrentUserNotifications);
router.get("/unread-count", getCurrentUserUnreadNotificationCount);
router.patch("/:id/read", markCurrentUserNotificationAsRead);
router.delete("/clear", clearCurrentUserNotifications);
router.post('/wellbeing-reminder', createCurrentUserWellbeingReminder)

export default router;