import prisma from "../config/prisma.js";

export async function getAllUsers() {
  return prisma.user.findMany();
}
