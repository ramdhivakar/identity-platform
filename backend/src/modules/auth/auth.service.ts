import bcrypt from "bcrypt";
import prisma from "../../config/prisma.js";
import type { LoginInput } from "./auth.schema.js";

export async function loginUser(data: LoginInput) {
  // Step 1: Find user by email
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  // Step 2: User not found
  if (!user) {
    throw new Error("Invalid email or password.");
  }

  // Step 3: Compare password
  const passwordMatch = await bcrypt.compare(data.password, user.password);

  if (!passwordMatch) {
    throw new Error("Invalid email or password.");
  }

  // Step 4
  // JWT generation comes next

  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    isActive: user.isActive,
    // roleId: user.roleId,
  };
}
