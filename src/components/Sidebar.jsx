import React from "react";

export default function Sidebar({ projects, selectedProjectId, onSelect }) {
    return (
        <aside className="w-full md:w-80 bg-slate-900 text-slate-300 flex-none md:h-screen p-4 md:p-6 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col shadow-2xl z-10" role="navigation">
            <div className="mb-4 md:mb-8 px-2 flex justify-between items-center md:block">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Dashboard</h2>
                    <p className="text-xs md:text-sm text-slate-500 mt-1">Project Management</p>
                </div>
            </div>
            <ul className="flex md:flex-col gap-3 flex-row overflow-x-auto md:overflow-y-auto md:overflow-x-hidden pr-2 pb-2 md:pb-0">
                {projects.map(project => {
                    const isSelected = project.id === selectedProjectId;
                    return (
                        <li key={project.id} className="flex-none w-48 md:w-auto">
                            <button
                                onClick={() => onSelect(project.id)}
                                aria-current={isSelected ? "true" : undefined}
                                className={`group w-full flex items-center justify-between text-left py-2 px-3 md:py-3 md:px-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                                    isSelected 
                                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/50 ring-1 ring-white/10" 
                                    : "hover:bg-slate-800 hover:text-white"
                                }`}
                            >
                                <span className="font-medium whitespace-nowrap md:whitespace-normal truncate">{project.title}</span>
                                {isSelected && (
                                    <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] ml-2 shrink-0"></div>
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
}
