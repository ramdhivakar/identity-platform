import { Request, Response } from "express";
import { ZodError } from "zod";

import { createUserSchema } from "./user.schema.js";
import { createUser } from "./user.service.js";

export async function createUserHandler(req: Request, res: Response) {
  try {
    console.log("Request Body:", req.body);

    const data = createUserSchema.parse(req.body);
    console.log("Validation Passed");

    const user = await createUser(data);
    console.log("User Created:", user);

    return res.status(201).json({
      success: true,
      message: "User created successfully.",
      data: user,
    });
  } catch (error) {
    console.error("Controller Error:", error);

    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: error.issues,
      });
    }

    if (error instanceof Error) {
      return res.status(400).json({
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
