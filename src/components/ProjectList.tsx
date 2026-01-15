"use client";

import { Project } from "@/types/project";

interface ProjectListProps {
    projects: Project[];
    selectedProjectId?: string;
    onSelect: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (project: Project) => void;
}

export default function ProjectList({ projects, selectedProjectId, onSelect, onDelete, onEdit }: ProjectListProps) {

    const handleEditClick = (e: React.MouseEvent, project: Project) => {
        e.stopPropagation();
        onEdit(project);
    };

    const handleDeleteClick = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        onDelete(id);
    };

    return (
        <div className="flex gap-3 overflow-x-auto pb-8 pt-2 no-scrollbar scroll-smooth">
            <button
                onClick={() => onSelect("")}
                className={`px-5 py-2.5 rounded-2xl whitespace-nowrap transition-all duration-300 font-bold text-sm flex items-center gap-2 ${selectedProjectId === ""
                        ? "bg-zinc-900 text-white shadow-xl shadow-zinc-200 ring-4 ring-zinc-900/10"
                        : "bg-white border border-zinc-200 text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50"
                    }`}
            >
                All Projects
            </button>

            {projects.map((project) => (
                <div key={project.id} className="relative group">
                    <button
                        onClick={() => onSelect(project.id)}
                        className={`px-5 py-2.5 rounded-2xl whitespace-nowrap transition-all duration-300 font-bold text-sm flex items-center gap-3 ${selectedProjectId === project.id
                                ? "bg-zinc-900 text-white shadow-xl shadow-zinc-200 ring-4 ring-zinc-900/10"
                                : "bg-white border border-zinc-200 text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50"
                            }`}
                    >
                        <div className={`w-2 h-2 rounded-full ${selectedProjectId === project.id ? "bg-blue-400 animate-pulse" : "bg-zinc-300 group-hover:bg-zinc-400 transition-colors"}`} />
                        {project.name}
                    </button>

                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center py-1.5 px-3 bg-white border border-zinc-100 shadow-xl shadow-zinc-900/5 rounded-xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 z-10">
                        <button
                            onClick={(e) => handleEditClick(e, project)}
                            className="px-2 py-1 text-[10px] font-black uppercase tracking-tighter text-zinc-400 hover:text-blue-600 transition-colors"
                        >
                            Edit
                        </button>
                        <div className="w-px h-3 bg-zinc-100 mx-1" />
                        <button
                            onClick={(e) => handleDeleteClick(e, project.id)}
                            className="px-2 py-1 text-[10px] font-black uppercase tracking-tighter text-zinc-400 hover:text-red-600 transition-colors"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
