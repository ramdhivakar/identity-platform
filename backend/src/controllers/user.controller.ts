import { Request, Response } from "express";
import { getAllUsers } from "../services/user.service.js";

export async function getUsers(req: Request, res: Response) {
  try {
    const users = await getAllUsers();

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}
