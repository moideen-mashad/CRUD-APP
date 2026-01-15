# Beginner CRUD Development Guide  
## React + TypeScript + Next.js (Using MockAPI)

This guide is written **for beginners** who want to learn **CRUD** as a **frontend developer**
using **React, TypeScript, and Next.js**, without building a backend.

You will use **MockAPI** as a fake backend and focus fully on frontend skills.

---

## What You Will Build
A **Task & Project Management Dashboard** using:

- React + TypeScript
- Next.js (App Router)
- MockAPI (REST backend)

### Core Entities (Schemas)
We will create **3 resources**:

1. Users  
2. Projects  
3. Tasks  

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

## Step 2: Create API Schemas

### 1. Users Resource

Endpoint:
```
/users
```

Schema:
```json
{
  "id": "1",
  "name": "Moideen Mashad",
  "email": "mashad331@gmail.com",
  "role": "admin",
  "avatar": "https://i.pravatar.cc/150?img=1",
  "createdAt": "2026-01-15T10:00:00Z"
}
```

---

### 2. Projects Resource

Endpoint:
```
/projects
```

Schema:
```json
{
  "id": "101",
  "name": "Website Redesign",
  "description": "Upgrade landing page UI",
  "status": "active",
  "ownerId": "1",
  "createdAt": "2026-01-15T10:30:00Z"
}
```

Relation:
```
Project → User (ownerId)
```

---

### 3. Tasks Resource

Endpoint:
```
/tasks
```

Schema:
```json
{
  "id": "5001",
  "title": "Create Header Component",
  "description": "Responsive navbar",
  "status": "in_progress",
  "priority": "high",
  "projectId": "101",
  "assignedTo": "1",
  "dueDate": "2026-01-20",
  "createdAt": "2026-01-15T11:00:00Z"
}
```

Relations:
```
Task → Project (projectId)
Task → User (assignedTo)
```

---

## Step 3: Create Next.js App (TypeScript)

```bash
npx create-next-app@latest crud-dashboard --typescript
cd crud-dashboard
npm run dev
```

---

## Step 4: Project Folder Structure

```
src/
 ├── app/
 │   ├── page.tsx
 │   └── dashboard/
 │       └── page.tsx
 ├── services/
 │   ├── api.ts
 │   ├── users.service.ts
 │   ├── projects.service.ts
 │   └── tasks.service.ts
 ├── types/
 │   ├── user.ts
 │   ├── project.ts
 │   └── task.ts
 └── components/
     ├── TaskForm.tsx
     ├── TaskList.tsx
     └── ProjectList.tsx
```

---

## Step 5: API Setup (Axios)

```bash
npm install axios
```

### `services/api.ts`
```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "https://YOUR_PROJECT_ID.mockapi.io",
});
```

---

## Step 6: TypeScript Types

### `types/task.ts`
```ts
export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
  projectId: string;
  assignedTo: string;
  dueDate: string;
}
```

---

## Step 7: CRUD Service Example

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

## Step 8: Fetch & Display Tasks (React)

### `app/dashboard/page.tsx`
```tsx
"use client";

import { useEffect, useState } from "react";
import { getTasks } from "@/services/tasks.service";
import { Task } from "@/types/task";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    getTasks().then(res => setTasks(res.data));
  }, []);

  return (
    <div>
      <h1>Tasks</h1>
      {tasks.map(task => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.status}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## Step 9: CRUD Flow (Beginner Friendly)

| Action | API |
|-----|-----|
Create Task | POST /tasks |
Read Tasks | GET /tasks |
Update Task | PUT /tasks/:id |
Delete Task | DELETE /tasks/:id |

---

## Step 10: Best Practices for Beginners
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
