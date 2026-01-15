import { api } from "./api";
import { Project } from "@/types/project";

export const getProjects = () => 
  api.get<Project[]>("/projects");

export const getProject = (id: string) => 
  api.get<Project>(`/projects/${id}`);

export const createProject = (data: Partial<Project>) => 
  api.post<Project>("/projects", data);

export const updateProject = (id: string, data: Partial<Project>) => 
  api.put<Project>(`/projects/${id}`, data);

export const deleteProject = (id: string) => 
  api.delete(`/projects/${id}`);
