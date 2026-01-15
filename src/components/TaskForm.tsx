"use client";

import { useState, useEffect } from "react";
import { Task } from "@/types/task";
import { Project } from "@/types/project";

interface TaskFormProps {
    projects: Project[];
    initialData?: Task | null;
    onSubmit: (data: Partial<Task>) => void;
    onCancel: () => void;
}

export default function TaskForm({ projects, initialData, onSubmit, onCancel }: TaskFormProps) {
    const [formData, setFormData] = useState<Partial<Task>>({
        title: "",
        description: "",
        status: "todo",
        priority: "medium",
        projectId: projects[0]?.id || "",
        dueDate: new Date().toISOString().split("T")[0],
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-6 -mx-8 px-8 mb-6">
                <div>
                    <h2 className="text-2xl font-black text-zinc-900 leading-none">
                        {initialData ? "Edit Task" : "New Task"}
                    </h2>
                    <p className="text-zinc-500 text-sm mt-1 font-medium">Capture the details of your next milestone.</p>
                </div>
                <button
                    type="button"
                    onClick={onCancel}
                    className="bg-zinc-50 text-zinc-400 p-2 rounded-xl hover:text-zinc-900 hover:bg-zinc-100 transition-all"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div className="space-y-5">
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">Task Title</label>
                    <input
                        name="title"
                        className="w-full h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none font-semibold text-zinc-900 placeholder:text-zinc-300"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="What needs to be done?"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">Context / Description</label>
                    <textarea
                        name="description"
                        className="w-full min-h-[100px] p-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none font-medium text-zinc-900 placeholder:text-zinc-300 resize-none"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Provide some background details..."
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">Progress Status</label>
                        <select
                            name="status"
                            className="w-full h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:bg-white focus:border-blue-500 transition-all outline-none font-bold text-zinc-700 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23cbd5e1%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%3E%3C/path%3E%3C/svg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="todo">To Do</option>
                            <option value="in_progress">In Progress</option>
                            <option value="done">Completed</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">Urgency</label>
                        <select
                            name="priority"
                            className="w-full h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:bg-white focus:border-blue-500 transition-all outline-none font-bold text-zinc-700 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23cbd5e1%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%3E%3C/path%3E%3C/svg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat"
                            value={formData.priority}
                            onChange={handleChange}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">Parent Project</label>
                        <select
                            name="projectId"
                            className="w-full h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:bg-white focus:border-blue-500 transition-all outline-none font-bold text-zinc-700 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23cbd5e1%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%3E%3C/path%3E%3C/svg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat"
                            value={formData.projectId}
                            onChange={handleChange}
                            required
                        >
                            {projects.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">Deadline</label>
                        <input
                            name="dueDate"
                            type="date"
                            className="w-full h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:bg-white focus:border-blue-500 transition-all outline-none font-bold text-zinc-700"
                            value={formData.dueDate}
                            onChange={handleChange}
                        />
                    </div>
                </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-zinc-100 -mx-8 px-8 mt-4">
                <button
                    type="submit"
                    className="flex-1 h-14 bg-zinc-900 text-white rounded-2xl font-black text-lg hover:bg-zinc-800 hover:shadow-2xl hover:shadow-zinc-900/20 active:scale-[0.98] transition-all"
                >
                    {initialData ? "Apply Changes" : "Forge Task"}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="h-14 px-8 bg-zinc-100 text-zinc-400 rounded-2xl font-bold hover:bg-zinc-200 hover:text-zinc-600 transition-all active:scale-[0.98]"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
