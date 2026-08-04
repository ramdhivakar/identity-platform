import { Request, Response } from "express";
import { ZodError } from "zod";

import { loginSchema } from "./auth.schema.js";
import { loginUser } from "./auth.service.js";

export async function loginHandler(req: Request, res: Response) {
  try {
    // Validate request
    const data = loginSchema.parse(req.body);

    // Authenticate user
    const user = await loginUser(data);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: error.issues,
      });
    }

    if (error instanceof Error) {
      return res.status(401).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
}
