export interface TaskPriority {
  id: number;
  name: string;
}

export interface ProjectRole {
  id: number;
  name: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName?: string | null;
  comments?: Comment[];
}

export interface Comment {
  id: number;
  content: string;
  userId: number;
  createdOn: Date;
  user?: User;
}

/**
 * The join table `project_tasks` in the DB.
 */
export interface ProjectTask {
  id: number;
  projectId: number;
  taskId: number;

  // Relations (optional in TS – Prisma will populate them if selected)
  project?: Project;
  task?: Task;
}

/**
 * Updated `Task` – reflects the `tasks` table.
 */
export interface Task {
  id: number;
  name: string;
  description?: string | null;
  completedOn: Date;
  updatedOn: Date;
  taskPriorityId: number;

  // Relations
  projectTasks?: ProjectTask[];
  taskPriority?: TaskPriority;
}

/**
 * Updated `Project` – reflects the `projects` table.
 */
export interface Project {
  id: number;
  name: string;
  description?: string | null;
  archived: boolean;
  slug: string;

  // Relations
  projectTasks?: ProjectTask[];
  tasks?: Task[];               // convenience: tasks via ProjectTask join
}