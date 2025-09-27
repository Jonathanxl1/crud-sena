import { randomUUID } from "node:crypto";
import { prisma } from "./prisma";

const EIGHT_HOURS = 1000 * 60 * 60 * 8;
const THIRTY_DAYS = 1000 * 60 * 60 * 24 * 30;

export async function createSession(userId: string, remember = false) {
  const token = randomUUID();

  const record = await prisma.session.create({
    data: {
      token,
      remember,
      userId,
    },
  });

  return record;
}

export async function getSession(token?: string | null) {
  if (!token) {
    return null;
  }

  const record = await prisma.session.findUnique({ where: { token } });

  if (!record) {
    return null;
  }

  const ttl = record.remember ? THIRTY_DAYS : EIGHT_HOURS;
  const isExpired = Date.now() - record.createdAt.getTime() > ttl;

  if (isExpired) {
    await prisma.session.delete({ where: { token } }).catch(() => undefined);
    return null;
  }

  return record;
}

export async function deleteSession(token?: string | null) {
  if (!token) {
    return;
  }

  await prisma.session.delete({ where: { token } }).catch(() => undefined);
}
