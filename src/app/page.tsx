"use client";
// @ts-ignore: CSS side-effect import has no type declarations
import "./styles/style.css";
import { useState, useEffect } from "react";
import { Task, Project } from "../types/index";
import Link from "next/link";

export default function Home() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(1);
  const [newProjectName, setNewProjectName] = useState("");
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // Toggle theme
  useEffect(() => {
    document.body.className = mode;
  }, [mode]);

  // useeffect to get all of the things
  useEffect(() => {
    async function getAllProjects() {
      try {
        const res = await fetch("/api/projects"); // call API
        if (!res.ok) throw new Error("Failed to fetch projects");

        const data = await res.json(); // convert response to JSON
        console.log("Fetched projects:", data);
        setProjects(data);
      } catch (error) {
        console.error("Error:", error);
      }
    }

    async function addNewProject() {

    }

    getAllProjects();
  }, []);

  // Add new project
  const addProject = () => {
    if (newProjectName.trim() === "") return;
    const newProject: Project = {
      id: projects.length + 1,
      name: newProjectName,
      tasks: [],
    };
    setProjects([...projects, newProject]);
    setNewProjectName("");
  };

  // Add new task to selected project
  const addTask = () => {
    if (newTaskTitle.trim() === "" || !selectedProjectId) return;
    const updatedProjects = projects.map((project) =>
      project.id === selectedProjectId
        ? {
            ...project,
            tasks: [
              ...project.tasks,
              { id: project.tasks.length + 1, title: newTaskTitle, completed: false },
            ],
          }
        : project
    );
    setProjects(updatedProjects);
    setNewTaskTitle("");
  };

  // Toggle task completion
  const toggleTask = (projectId: number, taskId: number) => {
    const updatedProjects = projects.map((project) =>
      project.id === projectId
        ? {
            ...project,
            tasks: project.tasks.map((task) =>
              task.id === taskId ? { ...task, completed: !task.completed } : task
            ),
          }
        : project
    );
    setProjects(updatedProjects);
  };

  // Delete task
  const deleteTask = (projectId: number, taskId: number) => {
    const updatedProjects = projects.map((project) =>
      project.id === projectId
        ? {
            ...project,
            tasks: project.tasks.filter((task) => task.id !== taskId),
          }
        : project
    );
    setProjects(updatedProjects);
  };

  const selectedProject = projects.find((project) => project.id === selectedProjectId);

  return (
    <div className="container">
      <div className="main-items">
        {/* Sidebar */}
        <div className="panel-bar">
          <div className="panel-bar-header inter-font-bold">
            <h1>Projects</h1>
          </div>
          <div className="panel-bar-content">
            <nav>
              <ul>
                <li className="navbar-links">
                  <Link href={'/'}>
                    <span className="sidebar-text">Home</span>
                  </Link>
                  <Link href={'/'}>
                    <span className="sidebar-text">Account</span>
                  </Link>
                  <Link href={'/'}>
                    <span className="sidebar-text">Settings</span>
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="projects">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className={`project-item inter-font-normal ${
                    selectedProjectId === project.id ? "selected" : ""
                  }`}
                  onClick={() => setSelectedProjectId(project.id)}
                >
                  <span className="project-icon">📋</span>
                  {project.name}
                </div>
              ))}
            </div>
            <div className="add-project">
              <input
                type="text"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="New Project"
                className="inter-font-normal"
              />
              <button onClick={addProject} className="inter-font-semibold add-project-btn">
                Add
              </button>
            </div>
            <div>
              <div className="theme-toggle">
                <button
                  onClick={() => setMode(mode === "light" ? "dark" : "light")}
                  className="inter-font-semibold theme-btn"
                >
                  {mode === "light" ? "🌙 Dark" : "☀️ Light"} Mode
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Main Section */}
        <div className="main-section">
          {selectedProject ? (
            <>
              <h2 className="inter-font-bold main-section-title">{selectedProject.name}</h2>
              <div className="task-input">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Add a new task..."
                  className="inter-font-normal task-input-field"
                />
                <button onClick={addTask} className="inter-font-semibold add-task-btn">
                  Add Task
                </button>
              </div>
              {/* <div className="task-list">
                {selectedProject.tasks.length > 0 ? (
                  selectedProject.tasks.map((task) => (
                    <div key={task.id} className="task-item inter-font-normal">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(selectedProject.id, task.id)}
                        className="task-checkbox"
                      />
                      <span className={task.completed ? "completed" : ""}>{task.title}</span>
                      <button
                        onClick={() => deleteTask(selectedProject.id, task.id)}
                        className="delete-btn inter-font-semibold"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="inter-font-normal no-tasks">No tasks yet. Add one above!</p>
                )}
              </div> */}
            </>
          ) : (
            <p className="inter-font-normal no-project">Select a project to view tasks</p>
          )}
        </div>
      </div>
    </div>
  );
}