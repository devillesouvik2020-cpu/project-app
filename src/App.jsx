import React, { useState } from "react";
import { projects } from "./data/projects";
import Sidebar from "./components/Sidebar";
import ProjectDetails from "./components/ProjectDetails";

export default function App() {
    const [selectedProjectId, setSelectedProjectId] = useState("project1");
    const selectedProject = projects.find(p => p.id === selectedProjectId);

    return (
        <div className="flex flex-col md:flex-row h-screen bg-slate-50 font-sans overflow-hidden">
            <Sidebar
                projects={projects}
                selectedProjectId={selectedProjectId}
                onSelect={setSelectedProjectId}
            />
            <ProjectDetails project={selectedProject} />
        </div>
    );
}
