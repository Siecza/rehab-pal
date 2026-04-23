import { Router } from "express";
import {
  changeCurrentUserPassword,
  changeUserPasswordById,
  createUserController,
  getCurrentPhysioClients,
  getCurrentUser,
  getPhysiotherapists,
  getUserByIdController,
  getUsers,
  updateCurrentUserAccount,
  updateCurrentUserPersonalInfo,
  updateCurrentUserPreferences,
  updateCurrentUserRehabInfo,
  updateCurrentUserSettings,
  updateUserAccountById,
  updateUserPersonalInfoById,
  updateUserPreferencesById,
  updateUserRehabInfoById,
} from "../controllers/userController";
import {
  createRehabNoteForUser,
  getRehabNotesForUser,
} from "../controllers/rehabNoteController";

const router = Router();

router.get("/", getUsers);
router.post("/", createUserController);

router.get("/current", getCurrentUser);
router.get("/current/clients", getCurrentPhysioClients);
router.get("/physiotherapists", getPhysiotherapists);

router.put("/current/personal-info", updateCurrentUserPersonalInfo);
router.put("/current/rehab-info", updateCurrentUserRehabInfo);
router.put("/current/preferences", updateCurrentUserPreferences);
router.put("/current/account", updateCurrentUserAccount);
router.post("/current/change-password", changeCurrentUserPassword);
router.put("/current/settings", updateCurrentUserSettings);

router.get("/:id/rehab-notes", getRehabNotesForUser);
router.post("/:id/rehab-notes", createRehabNoteForUser);

router.put("/:id/personal-info", updateUserPersonalInfoById);
router.put("/:id/rehab-info", updateUserRehabInfoById);
router.put("/:id/preferences", updateUserPreferencesById);
router.put("/:id/account", updateUserAccountById);
router.post("/:id/change-password", changeUserPasswordById);

router.get("/:id", getUserByIdController);

export default router;