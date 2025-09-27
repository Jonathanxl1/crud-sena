import { defineEventHandler } from "h3";
import { requireUser } from "../../utils/auth";

export default defineEventHandler(async (event) => {
  const { userDto } = await requireUser(event);
  return { user: userDto };
});
