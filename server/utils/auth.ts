import type { Session, User } from "@prisma/client";
import {
  createError,
  deleteCookie,
  getCookie,
  H3Event,
  readBody,
  setCookie,
} from "h3";
import type {
  LoginResponseDto,
  RegisterRequestDto,
  RegisterResponseDto,
  UserDto,
} from "~~/dto/auth.dto";
import { createSession, deleteSession, getSession } from "./sessionStore";
import { createUser, findUserById, toUserDto, verifyCredentials } from "./userStore";

const SESSION_COOKIE = "session_token";

export async function handleLogin(event: H3Event): Promise<LoginResponseDto> {
  const body = await readValidatedBody(event);
  const user = await verifyCredentials(body.email, body.password);

  if (!user) {
    throw createError({ statusCode: 401, statusMessage: "Invalid credentials" });
  }

  const session = await createSession(user.id, body.remember ?? false);
  persistSessionCookie(event, session.token, session.remember);

  return {
    user: toUserDto(user),
  };
}

export async function handleRegister(event: H3Event): Promise<RegisterResponseDto> {
  const body = await readRegisterBody(event);

  const user = await createUser({
    name: body.name,
    email: body.email,
    password: body.password,
  });

  const session = await createSession(user.id, false);
  persistSessionCookie(event, session.token, session.remember);

  return {
    user: toUserDto(user),
  };
}

export async function requireUser(event: H3Event): Promise<{
  session: Session;
  user: User;
  userDto: UserDto;
}> {
  const token = getCookie(event, SESSION_COOKIE);
  const session = await getSession(token);

  if (!session) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const user = await findUserById(session.userId);

  if (!user) {
    await deleteSession(token);
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  return {
    session,
    user,
    userDto: toUserDto(user),
  };
}

export async function clearSession(event: H3Event) {
  const token = getCookie(event, SESSION_COOKIE);
  await deleteSession(token);
  deleteCookie(event, SESSION_COOKIE, { path: "/" });
}

function persistSessionCookie(event: H3Event, token: string, remember: boolean) {
  setCookie(event, SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: remember ? 60 * 60 * 24 * 30 : 60 * 60 * 8,
  });
}

async function readValidatedBody(event: H3Event) {
  const body = await readBody<{
    email?: string;
    password?: string;
    remember?: boolean;
  }>(event);

  if (!body?.email || !body?.password) {
    throw createError({ statusCode: 400, statusMessage: "Email and password are required" });
  }

  return body;
}

async function readRegisterBody(event: H3Event) {
  const body = await readBody<RegisterRequestDto | undefined>(event);

  if (!body?.name?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Name is required" });
  }

  if (!body.email?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Email is required" });
  }

  if (!body.password || body.password.length < 6) {
    throw createError({
      statusCode: 400,
      statusMessage: "Password must be at least 6 characters",
    });
  }

  return {
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    password: body.password,
  } satisfies RegisterRequestDto;
}
