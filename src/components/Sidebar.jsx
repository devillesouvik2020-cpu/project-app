import React from "react";

export default function Sidebar({ projects, selectedProjectId, onSelect }) {
    return (
        <aside className="w-80 bg-slate-900 text-slate-300 h-screen p-6 border-r border-slate-800 flex flex-col shadow-2xl z-10" role="navigation">
            <div className="mb-8 px-2">
                <h2 className="text-2xl font-bold text-white tracking-tight">Dashboard</h2>
                <p className="text-sm text-slate-500 mt-1">Project Management</p>
            </div>
            <ul className="space-y-3 flex-1 overflow-y-auto pr-2">
                {projects.map(project => {
                    const isSelected = project.id === selectedProjectId;
                    return (
                        <li key={project.id}>
                            <button
                                onClick={() => onSelect(project.id)}
                                aria-current={isSelected ? "true" : undefined}
                                className={`group w-full flex items-center justify-between text-left py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                                    isSelected 
                                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/50 ring-1 ring-white/10" 
                                    : "hover:bg-slate-800 hover:text-white"
                                }`}
                            >
                                <span className="font-medium">{project.title}</span>
                                {isSelected && (
                                    <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
}
