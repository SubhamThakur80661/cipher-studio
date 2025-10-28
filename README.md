## CipherStudio

A browser-based React IDE with file explorer, editor, and live preview using Sandpack. Includes backend stubs for users, projects, and files.

### Quick Start

Frontend

1. cd frontend
2. npm i
3. npm run dev

Backend

1. cd backend
2. npm i
3. npm run dev

### Features (MVP)
- File explorer, basic editor (textarea), live preview (Sandpack)
- Multiple projects via projectId, persisted to localStorage
- Project switcher in topbar; create file/folder
- Backend Express stubs for Users, Projects, Files

### Planned
- MongoDB + S3 integration for persistence
- Auth
- Rename/delete UI, theme switcher, autosave toggle

### Tech
- React + Vite
- @codesandbox/sandpack-react
- Express

---

## Setup & Scripts

- Node: >= 18
- Package manager: npm

Commands

- Frontend: `cd frontend && npm i && npm run dev` (http://localhost:5173)
- Backend: `cd backend && npm i && npm run dev` (http://localhost:4000)

## Usage Guide

- Project Switching: Use the topbar input to set a `projectId` and click Open. Each project is persisted to localStorage under its id.
- Files:
  - Create file/folder from the topbar buttons
  - Click a file in the explorer to open it in the editor
  - Rename/Delete the active file via topbar actions (delete is recursive)
- Live Preview: Right pane hot-reloads via Sandpack as you type.
- Theme: Toggle Light/Dark from the header.

## Architecture Overview

Frontend (Vite + React)

- Components: Explorer, Editor (Monaco), Preview (Sandpack), Topbar, StatusBar
- State hooks: `useProject` (files tree, persistence), `useTheme`
- Sandpack receives a generated files map from the project state

Backend (Express, in-memory stubs)

- Users: `POST /api/users`, `POST /api/users/login`
- Projects: `POST /api/projects`, `GET /api/projects/:id`, `GET /api/projects/user/:userId`, `PUT /api/projects/:id`, `DELETE /api/projects/:id`
- Files: `POST /api/files`, `GET /api/files/:id`, `PUT /api/files/:id`, `DELETE /api/files/:id`



## Folder Structure

- frontend/
  - src/components: UI components
  - src/state: hooks (`useProject`, `useTheme`)
  - src/App.tsx: layout composition
- backend/
  - src/index.js: Express app and APIs

