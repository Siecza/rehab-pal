import { ExpressAuth } from "@auth/express";
import { Router } from "express";
import { authConfig } from "../auth/authConfig";

const router = Router();

router.use("/", ExpressAuth(authConfig));

export default router;