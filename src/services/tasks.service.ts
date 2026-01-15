import { api } from "./api";
import { Task } from "@/types/task";

export const getTasks = () => 
  api.get<Task[]>("/tasks");

export const getTask = (id: string) => 
  api.get<Task>(`/tasks/${id}`);

export const createTask = (data: Partial<Task>) => 
  api.post<Task>("/tasks", data);

export const updateTask = (id: string, data: Partial<Task>) => 
  api.put<Task>(`/tasks/${id}`, data);

export const deleteTask = (id: string) => 
  api.delete(`/tasks/${id}`);

export const getTasksByProject = (projectId: string) =>
  api.get<Task[]>(`/tasks?projectId=${projectId}`);
