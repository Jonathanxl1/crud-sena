import type { Prisma, User } from "@prisma/client";
import { createError } from "h3";
import type { UserDto } from "~~/dto/auth.dto";
import { prisma } from "./prisma";

export async function findUserByEmail(email: string) {
  return prisma.user.findFirst({
    where: {
      email: {
        equals: email,
        mode: "insensitive",
      },
    },
  });
}

export async function findUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export function toUserDto(user: Pick<User, "id" | "name" | "email">): UserDto {
  const { id, name, email } = user;
  return { id, name, email };
}

export async function verifyCredentials(email: string, password: string) {
  const user = await findUserByEmail(email);

  if (!user || user.password !== password) {
    return null;
  }

  return user;
}

export async function createUser(data: { name: string; email: string; password: string }) {
  try {
    const user = await prisma.user.create({
      data,
    });
    return user;
  } catch (error) {
    const prismaError = error as Prisma.PrismaClientKnownRequestError;
    if (prismaError.code === "P2002") {
      throw createError({
        statusCode: 409,
        statusMessage: "Email already registered",
      });
    }
    throw error;
  }
}
