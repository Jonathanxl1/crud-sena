import { defineEventHandler } from "h3";
import { requireUser } from "../../utils/auth";
import { listTodos } from "../../utils/todoStore";

export default defineEventHandler(async (event) => {
  const { user } = await requireUser(event);
  const items = await listTodos(user.id);
  return { items };
});
