# Beginner CRUD Development Guide  
## React + TypeScript + Next.js (Using MockAPI)

This guide is written **for beginners** who want to learn **CRUD** as a **frontend developer**
using **React, TypeScript, and Next.js**, without building a backend.

You will use **MockAPI** as a fake backend and focus fully on frontend skills.

---

## What You Will Build
A **Task & Project Management App** using:

- React + TypeScript
- Next.js (App Router)
- MockAPI (REST backend)

### Core Entities (Schemas)
We will create **2 resources**:

1. Projects
2. Tasks

---

## Prerequisites
You should know:
- Basic React (components, props, state)
- Basic TypeScript types
- Basic Next.js routing

You do **NOT** need backend or database knowledge.

---

## Step 1: Create MockAPI Project

1. Go to https://mockapi.io
2. Create a new project
3. Copy the base URL

Example:
```
https://abcd1234.mockapi.io
```

---

## Step 2: How to Create a Resource (Schema)
   
When you click **"New Resource"** in MockAPI, you define the fields and their types. MockAPI uses **Faker.js** to generate realistic data.

### Common Data Types in MockAPI:

| Type | Use Case | MockAPI/Faker Selection |
|------|----------|-------------------------|
| **String** | Text, Names, etc. | `Name`, `Name.firstName`, `Lorem.words`, or `Custom` |
| **Number** | Prices, Count, Age | `Number`, `Random.numeric`, or `Integer` |
| **Date** | CreatedAt, Deadlines | `Date.recent`, `Date.future`, or `Date.anywhere` |
| **Boolean** | Status, IsActive | `Boolean` |
| **Image** | Profile pics, Thumbnails | `Image.avatar` or `Image.imageUrl` |
| **ID** | Unique Identifier | Generated automatically as a **String** |

**Pro Tip:** If you want a specific field like `role` to be a string but not random, set it to `Custom` and provide a default value.

---

## Step 3: Create API Schemas (Practical Example)

### 1. Projects Resource

**Endpoint:** `/projects`

**MockAPI Configuration:**

| Field | MockAPI Type | Faker Selection | Data Type |
|-------|--------------|-----------------|-----------|
| `id` | - | (Auto Generated) | String |
| `name` | Company | `Company.catchPhrase` | String |
| `description`| Lorem | `Lorem.sentence` | String |
| `status` | Custom | (e.g., `active`, `archived`) | String |
| `createdAt` | Date | `Date.recent` | Date String |

**Example Response:**
```json
{
  "id": "101",
  "name": "Website Redesign",
  "description": "Upgrade landing page UI",
  "status": "active",
  "createdAt": "2026-01-15T10:30:00Z"
}
```

---

### 2. Tasks Resource

**Endpoint:** `/tasks`

**MockAPI Configuration:**

| Field | MockAPI Type | Faker Selection | Data Type |
|-------|--------------|-----------------|-----------|
| `id` | - | (Auto Generated) | String |
| `title` | Lorem | `Lorem.words` | String |
| `description`| Lorem | `Lorem.paragraph` | String |
| `status` | Custom | (e.g., `todo`, `done`) | String |
| `priority` | Custom | (e.g., `high`, `low`) | String |
| `projectId` | Number/Custom | (Match a Project ID) | String |
| `dueDate` | Date | `Date.future` | Date String |
| `createdAt` | Date | `Date.recent` | Date String |

**Example Response:**
```json
{
  "id": "5001",
  "title": "Create Header Component",
  "description": "Responsive navbar",
  "status": "in_progress",
  "priority": "high",
  "projectId": "101",
  "dueDate": "2026-01-20",
  "createdAt": "2026-01-15T11:00:00Z"
}
```

**Relation:**
```
Task → Project (projectId)
```

---

## Step 4: Create Next.js App (TypeScript)

```bash
npx create-next-app@latest crud-dashboard --typescript
cd crud-dashboard
npm run dev
```

---

## Step 5: Project Folder Structure

```
src/
 ├── app/
 │   ├── page.tsx
 │   └── dashboard/
 │       └── page.tsx
 ├── services/
 │   ├── api.ts
 │   ├── projects.service.ts
 │   └── tasks.service.ts
 ├── types/
 │   ├── project.ts
 │   └── task.ts
 └── components/
     ├── TaskForm.tsx
     ├── TaskList.tsx
     ├── ProjectList.tsx
     └── ProjectForm.tsx
```

---

## Step 6: Environment Variables

Create a `.env.local` file in your root directory. This keeps your API URL safe and easy to change.

In Next.js, variables must start with `NEXT_PUBLIC_` to be used in the browser.

### `.env.local`
```env
NEXT_PUBLIC_API_URL=https://YOUR_PROJECT_ID.mockapi.io
```

---

## Step 7: API Setup (Axios)

```bash
npm install axios
```

### `services/api.ts`
```ts
import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
```

---

## Step 8: TypeScript Types

### `types/project.ts`
```ts
export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "archived";
  createdAt: string;
}
```

### `types/task.ts`
```ts
export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
  projectId: string;
  dueDate: string;
}
```

---

## Step 9: CRUD Service Example

### `services/tasks.service.ts`
```ts
import { api } from "./api";
import { Task } from "@/types/task";

export const getTasks = () =>
  api.get<Task[]>("/tasks");

export const createTask = (data: Partial<Task>) =>
  api.post("/tasks", data);

export const updateTask = (id: string, data: Partial<Task>) =>
  api.put(`/tasks/${id}`, data);

export const deleteTask = (id: string) =>
  api.delete(`/tasks/${id}`);
```

---

## Step 10: Fetch & Display Tasks (React)

### `app/dashboard/page.tsx`
```tsx
"use client";

import { useEffect, useState } from "react";
import { getTasks, createTask } from "@/services/tasks.service";
import { getProjects, createProject } from "@/services/projects.service";
import { Task } from "@/types/task";
import { Project } from "@/types/project";
import TaskList from "@/components/TaskList";
import TaskForm from "@/components/TaskForm";
import ProjectForm from "@/components/ProjectForm";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);

  const fetchData = async () => {
    const [tRes, pRes] = await Promise.all([getTasks(), getProjects()]);
    setTasks(tRes.data);
    setProjects(pRes.data);
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="p-8">
      <div className="flex gap-4 mb-8">
        <button onClick={() => setIsTaskFormOpen(true)} className="bg-blue-600 text-white p-3 rounded">
          + New Task
        </button>
        <button onClick={() => setIsProjectFormOpen(true)} className="bg-zinc-800 text-white p-3 rounded">
          + New Project
        </button>
      </div>

      {isTaskFormOpen && (
        <TaskForm projects={projects} onSubmit={async (d) => { await createTask(d); fetchData(); setIsTaskFormOpen(false); }} onCancel={() => setIsTaskFormOpen(false)} />
      )}

      {isProjectFormOpen && (
        <ProjectForm onSubmit={async (d) => { await createProject(d); fetchData(); setIsProjectFormOpen(false); }} onCancel={() => setIsProjectFormOpen(false)} />
      )}

      <TaskList tasks={tasks} onDelete={() => {}} onEdit={() => {}} />
    </div>
  );
}
```

---

## Step 11: Task Form Component

### `components/TaskForm.tsx`
```tsx
"use client";
import React, { useState } from "react";
import { Task } from "@/types/task";
import { Project } from "@/types/project";

export default function TaskForm({ projects, onSubmit, onCancel, initialData }) {
  const [formData, setFormData] = useState(initialData || {
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    projectId: projects[0]?.id || "",
  });

  // Single handler for all inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded-lg shadow-lg">
      <input name="title" value={formData.title} onChange={handleChange} placeholder="Task Title" required />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="todo">Todo</option>
        <option value="done">Done</option>
      </select>
      <button type="submit">Save Task</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
```

---

## Step 12: Project Form Component

### `components/ProjectForm.tsx`
```tsx
"use client";
import React, { useState } from "react";
import { Project } from "@/types/project";

export default function ProjectForm({ onSubmit, onCancel, initialData }) {
  const [formData, setFormData] = useState(initialData || {
    name: "",
    description: "",
    status: "active",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }}>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Project Name" required />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
      <button type="submit">Save Project</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
```

---

## Step 13: CRUD Flow (Beginner Friendly)

| Action | API |
|-----|-----|
Create Task | POST /tasks |
Read Tasks | GET /tasks |
Update Task | PUT /tasks/:id |
Delete Task | DELETE /tasks/:id |

---

## Step 14: Best Practices for Beginners
- Keep API logic outside UI
- Use TypeScript interfaces
- Handle loading and error states
- Build small components
- Commit code often

---

## Final Outcome
After completing this guide, you will:
✔ Understand CRUD clearly  
✔ Use MockAPI like a backend  
✔ Build React + Next.js apps confidently  
✔ Be interview-ready for frontend roles  

---

## Next Steps
- Add React Query
- Add form validation
- Add role-based UI
- Add pagination & filters
- Deploy to Vercel

---
