import { createError, defineEventHandler, readBody } from "h3";
import type { CreateTodoDto } from "~~/dto/todo.dto";
import { requireUser } from "../../utils/auth";
import { createTodo } from "../../utils/todoStore";

export default defineEventHandler(async (event) => {
  const { user } = await requireUser(event);
  const payload = await readBody<CreateTodoDto>(event);
  const title = payload?.title?.trim();

  if (!title) {
    throw createError({ statusCode: 400, statusMessage: "Title is required" });
  }

  const todo = await createTodo(user.id, {
    title,
    description: payload?.description?.trim() || undefined,
  });

  return { todo };
});
