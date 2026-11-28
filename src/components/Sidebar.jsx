import React from "react";

export default function Sidebar({ projects, selectedProjectId, onSelect }) {
    return (
        <aside className="w-full md:w-80 lg:w-96 bg-slate-900 text-slate-300 flex-none md:h-screen p-4 md:p-6 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col shadow-2xl z-10 overflow-hidden" role="navigation">
            {/* Header */}
            <div className="mb-4 md:mb-6 px-1 flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-600/30">
                            DE
                        </div>
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">Dream Enterprise</h2>
                            <p className="text-xs text-slate-400">Project Management</p>
                        </div>
                    </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-800 text-indigo-400 border border-slate-700">
                    {projects.length} Projects
                </span>
            </div>

            {/* Quick summary strip */}
            <div className="mb-4 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between text-xs">
                <div>
                    <span className="text-slate-400 block">Total Portfolio</span>
                    <span className="font-bold text-emerald-400 text-sm">₹2.35 Crore</span>
                </div>
                <div className="text-right">
                    <span className="text-slate-400 block">Locations</span>
                    <span className="font-semibold text-slate-200">Hyderabad (All)</span>
                </div>
            </div>

            {/* Projects list */}
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">
                Active & Upcoming Projects
            </div>

            <ul className="flex md:flex-col gap-2.5 flex-row overflow-x-auto md:overflow-y-auto md:overflow-x-hidden pr-1 pb-2 md:pb-4 flex-1">
                {projects.map((project, idx) => {
                    const isSelected = project.id === selectedProjectId;
                    return (
                        <li key={project.id} className="flex-none w-64 md:w-auto">
                            <button
                                onClick={() => onSelect(project.id)}
                                aria-current={isSelected ? "true" : undefined}
                                className={`group w-full text-left p-3.5 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                                    isSelected 
                                    ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-950/50 ring-1 ring-white/20" 
                                    : "bg-slate-800/40 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800/60"
                                }`}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                        isSelected 
                                            ? "bg-white/20 text-white" 
                                            : "bg-slate-700 text-slate-300"
                                    }`}>
                                        {project.client.name}
                                    </span>
                                    <span className={`text-xs font-bold ${isSelected ? "text-emerald-200" : "text-emerald-400"}`}>
                                        {project.details.value}
                                    </span>
                                </div>
                                
                                <div className="font-semibold text-sm leading-snug line-clamp-1 mb-1">
                                    {project.title}
                                </div>

                                <div className="flex items-center justify-between text-xs text-slate-400">
                                    <span className={`truncate text-[11px] ${isSelected ? "text-indigo-100" : "text-slate-400"}`}>
                                        {project.details.structure} • {project.details.location.split(",")[0]}
                                    </span>
                                    <span className={`text-[11px] font-medium shrink-0 ml-2 ${isSelected ? "text-indigo-200" : "text-slate-400"}`}>
                                        {project.details.duration}
                                    </span>
                                </div>
                            </button>
                        </li>
                    );
                })}
            </ul>

            {/* Footer */}
            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 hidden md:flex items-center justify-between">
                <span>Contractor: Dream Enterprise</span>
                <span className="text-emerald-400">● Live Updates</span>
            </div>
        </aside>
    );
}
