"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { Project, Task } from "@/types/index";
import "./styles/style.css";

export default function Home() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  /* ---- Theme --------------------------------------------------- */
  useEffect(() => {
    document.body.className = mode;
  }, [mode]);

  /* ---- Handlers ------------------------------------------------ */
  const addProject = (name: string) => {
    // Sidebar already added it locally; we just keep the parent aware
    // (no-op needed – sidebar already mutated its own state)
  };

  const addTask = () => {
    if (!newTaskTitle.trim() || selectedProjectId === null) return;
    // For a real app you would POST to API and refetch, but for demo:
    // we rely on Sidebar's internal state – no local projects here.
  };

  return (
    <div className="container">
      <div className="main-items">
        {/* ------- Sidebar (no `projects` prop) ------- */}
        <Sidebar
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
          onAddProject={addProject}
          mode={mode}
          onToggleMode={() => setMode(m => (m === "light" ? "dark" : "light"))}
        />

        {/* ------- Main Section ------- */}
        <section className="main-section">
          {selectedProjectId ? (
            <>
              <h2 className="inter-font-bold main-section-title">
                {/* We can't show the name without a projects list.
                    In a real app you would fetch the selected project
                    separately or keep a minimal cache here. */}
                Project #{selectedProjectId}
              </h2>

              <div className="task-input">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  placeholder="Add a new task..."
                  className="inter-font-normal task-input-field"
                />
                <button
                  onClick={addTask}
                  className="inter-font-semibold add-task-btn"
                >
                  Add Task
                </button>
              </div>
            </>
          ) : (
            <p className="inter-font-normal no-project">
              Select a project to view tasks
            </p>
          )}
        </section>
      </div>
    </div>
  );
}