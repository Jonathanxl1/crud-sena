import { createError, defineEventHandler } from "h3";
import { requireUser } from "../../utils/auth";
import { deleteTodo } from "../../utils/todoStore";

export default defineEventHandler(async (event) => {
  const { user } = await requireUser(event);
  const todoId = event.context.params?.id;

  if (!todoId) {
    throw createError({ statusCode: 400, statusMessage: "Todo id is required" });
  }

  const deleted = await deleteTodo(user.id, todoId);

  if (!deleted) {
    throw createError({ statusCode: 404, statusMessage: "Todo not found" });
  }

  return { success: true };
});
