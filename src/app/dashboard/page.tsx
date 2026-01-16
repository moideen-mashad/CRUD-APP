"use client";

import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "@/services/tasks.service";
import { getProjects, createProject, updateProject, deleteProject } from "@/services/projects.service";
import { Task } from "@/types/task";
import { Project } from "@/types/project";
import TaskList from "@/components/TaskList";
import TaskForm from "@/components/TaskForm";
import ProjectList from "@/components/ProjectList";
import ProjectForm from "@/components/ProjectForm";

export default function DashboardPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [selectedProjectId, setSelectedProjectId] = useState<string>("");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = () => {
        setIsLoading(true);
        Promise.all([
            getTasks(),
            getProjects(),
        ])
            .then(([tasksRes, projectsRes]) => {
                setTasks(tasksRes.data);
                setProjects(projectsRes.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateOrUpdate = (data: Partial<Task>) => {
        const operation = editingTask
            ? updateTask(editingTask.id, data)
            : createTask(data);

        operation
            .then(() => {
                fetchData();
                setIsFormOpen(false);
                setEditingTask(null);
            })
            .catch((error) => {
                console.error("Error saving task:", error);
            });
    };

    const handleProjectCreateOrUpdate = (data: Partial<Project>) => {
        const operation = editingProject
            ? updateProject(editingProject.id, data)
            : createProject(data);

        operation
            .then(() => {
                fetchData();
                setIsProjectFormOpen(false);
                setEditingProject(null);
            })
            .catch((error) => {
                console.error("Error saving project:", error);
            });
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this task?")) {
            deleteTask(id)
                .then(() => {
                    fetchData();
                })
                .catch((error) => {
                    console.error("Error deleting task:", error);
                });
        }
    };

    const handleProjectDelete = (id: string) => {
        if (confirm("Are you sure? Deleting this project may affect its tasks.")) {
            deleteProject(id)
                .then(() => {
                    if (selectedProjectId === id) setSelectedProjectId("");
                    fetchData();
                })
                .catch((error) => {
                    console.error("Error deleting project:", error);
                });
        }
    };

    const handleEdit = (task: Task) => {
        setEditingTask(task);
        setIsFormOpen(true);
    };

    const handleProjectEdit = (project: Project) => {
        setEditingProject(project);
        setIsProjectFormOpen(true);
    };

    const filteredTasks = selectedProjectId
        ? tasks.filter((t) => t.projectId === selectedProjectId)
        : tasks;

    return (
        <div className="min-h-screen bg-[#fafafa] font-sans selection:bg-blue-100 selection:text-blue-900">
            <div className="max-w-5xl mx-auto px-6 py-12 md:py-20">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-2 border border-blue-100/50">
                            Workspace Dashboard
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-zinc-900 leading-[0.9]">
                            Project Hub
                        </h1>
                        <p className="text-zinc-500 text-lg font-medium max-w-sm leading-relaxed">
                            Organize your vision, track your progress, and deliver excellence.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditingTask(null);
                            setIsFormOpen(true);
                        }}
                        className="group relative inline-flex items-center gap-3 bg-zinc-900 text-white px-8 py-4 rounded-3xl font-black text-lg hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-900/20 active:scale-[0.97] whitespace-nowrap overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                            New Task
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-10 transition-opacity" />
                    </button>
                </header>

                {/* Modals */}
                {isFormOpen && (
                    <div className="fixed inset-0 bg-white/60 backdrop-blur-xl z-[100] flex items-center justify-center p-4 transition-all duration-500 animate-in fade-in">
                        <div className="bg-white rounded-[40px] w-full max-w-xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-zinc-100 overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
                            <TaskForm
                                projects={projects}
                                initialData={editingTask}
                                onSubmit={handleCreateOrUpdate}
                                onCancel={() => {
                                    setIsFormOpen(false);
                                    setEditingTask(null);
                                }}
                            />
                        </div>
                    </div>
                )}

                {isProjectFormOpen && (
                    <div className="fixed inset-0 bg-white/60 backdrop-blur-xl z-[100] flex items-center justify-center p-4 transition-all duration-500 animate-in fade-in">
                        <div className="bg-white rounded-[40px] w-full max-w-xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-zinc-100 overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
                            <ProjectForm
                                initialData={editingProject}
                                onSubmit={handleProjectCreateOrUpdate}
                                onCancel={() => {
                                    setIsProjectFormOpen(false);
                                    setEditingProject(null);
                                }}
                            />
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-12">
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Selective Projects</h2>
                            <button
                                onClick={() => {
                                    setEditingProject(null);
                                    setIsProjectFormOpen(true);
                                }}
                                className="group flex items-center gap-2 text-zinc-400 hover:text-zinc-900 transition-all font-bold text-xs"
                            >
                                <span className="w-5 h-5 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                                </span>
                                Define New
                            </button>
                        </div>
                        <ProjectList
                            projects={projects}
                            selectedProjectId={selectedProjectId}
                            onSelect={setSelectedProjectId}
                            onDelete={handleProjectDelete}
                            onEdit={handleProjectEdit}
                        />
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-6">
                            <h2 className="text-3xl font-black tracking-tight text-zinc-900">Actual Tasks</h2>
                            <div className="flex items-center gap-2 bg-zinc-100 px-4 py-1.5 rounded-2xl border border-zinc-200/50">
                                <span className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="text-xs font-black text-zinc-500 uppercase tracking-wider">
                                    {filteredTasks.length} Active
                                </span>
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-32 space-y-6">
                                <div className="relative w-12 h-12">
                                    <div className="absolute inset-0 border-4 border-zinc-100 rounded-full" />
                                    <div className="absolute inset-0 border-4 border-t-zinc-900 rounded-full animate-spin" />
                                </div>
                                <p className="text-zinc-400 font-bold text-sm uppercase tracking-widest animate-pulse">Synchronizing...</p>
                            </div>
                        ) : (
                            <TaskList
                                tasks={filteredTasks}
                                onDelete={handleDelete}
                                onEdit={handleEdit}
                            />
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
