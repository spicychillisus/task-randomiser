"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Project } from "@/types/index";
import "@/app/styles/sidebar.css";

interface SidebarProps {
  /** Callback when the user selects a different project */
  onSelectProject: (id: number) => void;
  /** Currently selected project id */
  selectedProjectId: number | null;
  /** Callback to add a new project (optimistic UI) */
  onAddProject: (name: string) => void;
  /** Dark / light mode state & toggle */
  mode: "light" | "dark";
  onToggleMode: () => void;
}

/**
 * Sidebar – fetches its own projects, no longer needs `projects` prop.
 */
export default function Sidebar({
  onSelectProject,
  selectedProjectId,
  onAddProject,
  mode,
  onToggleMode,
}: SidebarProps) {
  /** --------------------------------------------------------------
   *  Local state – projects are owned **inside** the Sidebar.
   *  -------------------------------------------------------------- */
  const [projects, setProjects] = useState<Project[]>([]);
  const [newProjectName, setNewProjectName] = useState("");

  /** --------------------------------------------------------------
   *  Load projects from the API (runs once on mount)
   *  -------------------------------------------------------------- */
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        if (!res.ok) throw new Error("Failed to fetch projects");
        const data: Project[] = await res.json();
        setProjects(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchProjects();
  }, []);

  /** --------------------------------------------------------------
   *  Optimistic add-project (mirrors parent logic)
   *  -------------------------------------------------------------- */
  const handleAddProject = () => {
    if (!newProjectName.trim()) return;
    const newProj: Project = {
      id: Math.max(...projects.map(p => p.id), 0) + 1,
      name: newProjectName.trim(),
      tasks: [],
    };
    setProjects(prev => [...prev, newProj]);
    onAddProject(newProjectName.trim());   // keep parent in sync
    setNewProjectName("");
  };

  return (
    <aside className="panel-bar">
      {/* ---------- Header ---------- */}
      <div className="panel-bar-header inter-font-bold">
        <h1>Projects</h1>
      </div>

      <div className="panel-bar-content">
        {/* ---------- Navigation Links ---------- */}
        <nav>
          <ul className="navbar-links">
            <li>
              <Link href="/">
                <span className="sidebar-text">Home</span>
              </Link>
            </li>
            <li>
              <Link href="/account">
                <span className="sidebar-text">Account</span>
              </Link>
            </li>
            <li>
              <Link href="/settings">
                <span className="sidebar-text">Settings</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* ---------- Projects List ---------- */}
        <section className="projects">
          <div className="projects-header">
            <h2>Your Projects</h2>
          </div>

          <div className="projects-container">
            {projects && projects.length > 0 ? (
                projects.map(project => (
                <div
                    key={project.id}
                    className={`project-item inter-font-normal ${
                    selectedProjectId === project.id ? "selected" : ""
                    }`}
                    onClick={() => onSelectProject(project.id)}
                >
                    {project.name}
                </div>
                ))
            ) : (
                <>
                    <div className="no-projects">No projects added yet...</div>
                </>
            )}
            </div>
        </section>

        {/* ---------- Add New Project ---------- */}
        <div className="add-project">
          <Link href={'/new-project'} style={{ width: "100%" }}>
            <button
                onClick={handleAddProject}
                className="inter-font-semibold add-project-btn"
                style={{ width: "100%" }}
            >
                Add New Project
            </button>
          </Link>
        </div>

        {/* ---------- Theme Toggle ---------- */}
        <div className="theme-toggle">
          <button
            onClick={onToggleMode}
            className="inter-font-semibold theme-btn"
          >
            {mode === "light" ? "Dark" : "Light"} Mode
          </button>
        </div>
      </div>
    </aside>
  );
}