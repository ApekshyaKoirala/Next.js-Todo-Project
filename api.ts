"use server";
import { ITask } from "./types/tasks";
const baseUrl = "http://localhost:3001/tasks";


export const getAllTodos = async (): Promise<ITask[]> => {
  const res = await fetch(`${baseUrl}`, { cache: "no-store" });
  const todos = await res.json();
  return todos;
};

export const AddTodo = async (todo: ITask): Promise<ITask> => {
  const res = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });
  const newTodo = await res.json();
  return newTodo;
};

export const EditTodo = async (todo: ITask): Promise<ITask> => {
  const res = await fetch(`${baseUrl}/${todo.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });
  const updatedTodo = await res.json();
  return updatedTodo;
};

export const DeleteTodo = async (id: string): Promise<void> => {
  await fetch(`${baseUrl}/${id}`, {
    method: "DELETE",
  });
};


