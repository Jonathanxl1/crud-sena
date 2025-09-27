import { createError, defineEventHandler, readBody } from "h3";
import type { UpdateTodoDto } from "~~/dto/todo.dto";
import { requireUser } from "../../utils/auth";
import { updateTodo } from "../../utils/todoStore";

export default defineEventHandler(async (event) => {
  const { user } = await requireUser(event);
  const todoId = event.context.params?.id;

  if (!todoId) {
    throw createError({ statusCode: 400, statusMessage: "Todo id is required" });
  }

  const body = await readBody<UpdateTodoDto | undefined>(event);
  const payload: UpdateTodoDto = {
    title: body?.title?.trim(),
    description: body?.description?.trim(),
    completed: body?.completed,
  };

  if (payload.title === "") {
    throw createError({ statusCode: 400, statusMessage: "Title cannot be empty" });
  }

  const todo = await updateTodo(user.id, todoId, payload);

  if (!todo) {
    throw createError({ statusCode: 404, statusMessage: "Todo not found" });
  }

  return { todo };
});
