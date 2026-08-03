import bcrypt from "bcrypt";
import prisma from "../../config/prisma.js";
import type { CreateUserInput } from "./user.schema.js";

const SALT_ROUNDS = 10;

export async function createUser(data: CreateUserInput) {
  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    throw new Error("User with this email already exists.");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      ...data,
      password: hashedPassword,
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      isActive: true,
      createdAt: true,
    },
  });

  return user;
}
