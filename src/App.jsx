import React, { useState } from "react";
import { projects } from "./data/projects";
import Sidebar from "./components/Sidebar";
import ProjectDetails from "./components/ProjectDetails";

export default function App() {
    const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || "raghava-corporate-office");
    const selectedProject = projects.find(p => p.id === selectedProjectId) || projects[0];

    return (
        <div className="flex flex-col md:flex-row h-screen bg-slate-100/70 font-sans overflow-hidden">
            <Sidebar
                projects={projects}
                selectedProjectId={selectedProject?.id}
                onSelect={setSelectedProjectId}
            />
            <ProjectDetails project={selectedProject} />
        </div>
    );
}
