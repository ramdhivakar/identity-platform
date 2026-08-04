import { Router } from "express";
import { loginHandler } from "./auth.controller.js";

const router = Router();

/**
 * POST /api/v1/auth/login
 */
router.post("/login", loginHandler);

export default router;
