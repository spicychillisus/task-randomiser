"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { Toggle } from "@/components";
import { Project } from "@/types/index";
import "../styles/style.css";
import "@/app/styles/sidebar.css";

export default function AddNewProject() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [projectName, setProjectName] = useState("");

  /* ---- Theme --------------------------------------------------- */
  useEffect(() => {
    document.body.className = mode;
  }, [mode]);

  /* ---- Add New Project (optimistic) --------------------------- */
  const addProject = (name: string) => {
    if (!name.trim()) return;
    // Sidebar will create the project locally; we just clear the input.
    setProjectName("");
  };

  return (
    <div className="container">
      <div className="main-items">
        {/* ------- Sidebar (no projects prop) ------- */}
        <Sidebar
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
          onAddProject={addProject}
          mode={mode}
          onToggleMode={() => setMode(m => (m === "light" ? "dark" : "light"))}
        />

        {/* ------- Main Section: Form ------- */}
        <section className="main-section">
          <div className="create-project-header">
            <h2 className="inter-font-bold main-section-title">
                Create New Project
            </h2>
          </div>

          <form className="project-input-form">
            <div className="project-input-metadata">
                <div className="project-input-form-input-field">
                    <label htmlFor="" className="project-input-form-text">Project Name</label>
                    <input type="text" className="project-input-form-box"/>
                </div>
                <div className="project-input-form-input-field">
                    <label htmlFor="" className="project-input-form-text">Project Description</label>
                    <textarea name="" id="" cols={30} rows={5} className="project-input-form-box"></textarea>
                </div>
            </div>
            <div className="project-date-of-completion-input">
                <div className="project-input-form-input-field">
                    <label htmlFor="" className="project-input-form-text">Estimated Date of Completion</label>
                    <input type="date" name="" id="" className="project-input-form-box deadline-date-input"/>
                    <span>You can change this date later on</span>
                </div>
                <div className="toggle-box">
                  <Toggle />
                </div>
                
            </div>
            <div className="tasks-and-members">
                <div className="tasks-and-members-header">
                    <h2>Add Tasks and Users</h2>
                </div>
                <div className="tasks-and-members-container">
                    <div className="add-project-tasks-container">
                        <div className="task-and-member-header">
                            <h2>Add Tasks</h2>
                        </div>
                    </div>
                    <div className="add-project-members-container">
                        <div className="task-and-member-header">
                            <h2>test</h2>
                        </div>
                        <form>
                            <input type="text" className="member-searchbar" />
                        </form>
                    </div>
                </div>
                
            </div>
            <div className="">
                <button type="button">Create New Project</button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}