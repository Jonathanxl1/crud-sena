import type { Prisma, Todo } from "@prisma/client";
import type { CreateTodoDto, TodoDto, UpdateTodoDto } from "~~/dto/todo.dto";
import { prisma } from "./prisma";

function toDto(record: Todo): TodoDto {
  return {
    id: record.id,
    title: record.title,
    description: record.description ?? undefined,
    completed: record.completed,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}

export async function listTodos(userId: string): Promise<TodoDto[]> {
  const todos = await prisma.todo.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return todos.map(toDto);
}

export async function createTodo(userId: string, payload: CreateTodoDto): Promise<TodoDto> {
  const todo = await prisma.todo.create({
    data: {
      userId,
      title: payload.title,
      description: payload.description ?? null,
    },
  });

  return toDto(todo);
}

export async function getTodo(userId: string, todoId: string) {
  return prisma.todo.findFirst({ where: { id: todoId, userId } });
}

export async function updateTodo(
  userId: string,
  todoId: string,
  payload: UpdateTodoDto,
) {
  const existing = await getTodo(userId, todoId);

  if (!existing) {
    return null;
  }

  const data: Prisma.TodoUpdateInput = {};

  if (typeof payload.title === "string") {
    data.title = payload.title;
  }

  if (Object.prototype.hasOwnProperty.call(payload, "description")) {
    data.description = payload.description ?? null;
  }

  if (typeof payload.completed === "boolean") {
    data.completed = payload.completed;
  }

  const todo = await prisma.todo.update({
    where: { id: todoId },
    data,
  });

  return toDto(todo);
}

export async function deleteTodo(userId: string, todoId: string) {
  const existing = await getTodo(userId, todoId);
  if (!existing) {
    return false;
  }

  await prisma.todo.delete({ where: { id: todoId } });
  return true;
}
