"use client";

import { Task } from "@/types/task";

interface TaskListProps {
    tasks: Task[];
    onDelete: (id: string) => void;
    onEdit: (task: Task) => void;
}

export default function TaskList({ tasks, onDelete, onEdit }: TaskListProps) {
    return (
        <div className="grid gap-4">
            {tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 bg-white border-2 border-dashed border-zinc-100 rounded-3xl">
                    <p className="text-zinc-400 font-medium">No tasks found in this project.</p>
                </div>
            ) : (
                tasks.map((task) => (
                    <div
                        key={task.id}
                        className="group p-5 bg-white border border-zinc-200/60 rounded-2xl hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
                    >
                        <div className="flex justify-between items-start gap-4">
                            <div className="space-y-1">
                                <h3 className="font-bold text-zinc-900 text-lg group-hover:text-blue-600 transition-colors">
                                    {task.title}
                                </h3>
                                <p className="text-zinc-500 text-sm leading-relaxed max-w-md">
                                    {task.description}
                                </p>
                            </div>

                            <div className="flex gap-1">
                                <button
                                    onClick={() => onEdit(task)}
                                    className="p-2.5 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all active:scale-90"
                                    title="Edit Task"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                                </button>
                                <button
                                    onClick={() => onDelete(task.id)}
                                    className="p-2.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all active:scale-90"
                                    title="Delete Task"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${task.priority === "high" ? "bg-red-50 text-red-600 border border-red-100" :
                                    task.priority === "medium" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                                        "bg-blue-50 text-blue-600 border border-blue-100"
                                }`}>
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                {task.priority}
                            </div>

                            <div className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-zinc-100 text-zinc-500 border border-zinc-200`}>
                                {task.status.replace("_", " ")}
                            </div>

                            {task.dueDate && (
                                <div className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-zinc-400 bg-zinc-50 px-2 py-1 rounded-lg border border-zinc-100">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>
                                    {new Date(task.dueDate).toLocaleDateString()}
                                </div>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
