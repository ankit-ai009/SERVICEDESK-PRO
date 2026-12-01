# ServiceDesk Pro

A full-stack IT service desk and incident-management application for raising support tickets, assigning technicians, tracking priorities and statuses, and monitoring service-level agreement (SLA) timers. It includes a dashboard, ticket list, and Kanban-style board.

## Live application

- **Frontend:** https://servicedesk-pro-1.onrender.com
- **Backend API:** https://servicedesk-pro-9z1j.onrender.com
- **Interactive API documentation:** https://servicedesk-pro-9z1j.onrender.com/docs
- **GitHub repository:** https://github.com/ankit-ai009/SERVICEDESK-PRO

## Screenshots

### Authentication
| Create account | Sign in |
|---|---|
| ![ServiceDesk Pro registration](docs/screenshots/register.png) | ![ServiceDesk Pro login](docs/screenshots/login.png) |

### Application
| Dashboard | Ticket management |
|---|---|
| ![ServiceDesk Pro dashboard](docs/screenshots/dashboard.png) | ![Ticket list](docs/screenshots/tickets.png) |

| Kanban board | API documentation |
|---|---|
| ![Ticket Kanban board](docs/screenshots/kanban-board.png) | ![FastAPI Swagger documentation](docs/screenshots/api-docs.png) |

## Features

- User registration and login.
- JWT-based authentication.
- Role-based access for admin, technician, and user roles.
- Create, list, update, and delete support tickets.
- Ticket priority management.
- Ticket status tracking: open, in progress, resolved, and closed.
- Technician assignment and workload visibility.
- SLA timers and breached-SLA monitoring.
- Dashboard summaries for ticket status and priority.
- Kanban board for visual ticket-status tracking.
- Ticket search and filtering by status and priority.
- CSV export of tickets.
- Dark-mode option.
- REST API with interactive Swagger documentation.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript (ES2023), HTML5, Tailwind CSS |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy |
| Database | PostgreSQL (Neon); SQLite for local development when `DATABASE_URL` is not set |
| Deployment | Render |
| API documentation | FastAPI / OpenAPI (Swagger UI) |

## Architecture

```text
Browser
  |
  v
React + Vite frontend (Render Static Site)
  |
  | HTTP / JSON requests + JWT bearer token
  v
FastAPI backend (Render Web Service)
  |
  | SQLAlchemy
  v
PostgreSQL database (Neon)
```

The React frontend calls the FastAPI REST API. The backend handles authentication, role checks, ticket operations, and database access.

## Project structure

```text
SERVICEDESK-PRO/
├── README.md
├── backend/
│   ├── main.py
│   ├── core.py
│   ├── requirements.txt
│   ├── models/
│   ├── routes/
│   ├── schemas/
│   └── services/
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js
        ├── styles.css
        ├── components/
        ├── pages/
        └── assets/
```

## Run locally

### Prerequisites

- Python installed
- Node.js and npm installed
- Git installed

### 1. Clone the repository

```bash
git clone https://github.com/ankit-ai009/SERVICEDESK-PRO.git
cd SERVICEDESK-PRO
```

### 2. Start the backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies and run FastAPI:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

By default, local development uses SQLite unless `DATABASE_URL` is configured. If using Neon or another PostgreSQL database locally, set `DATABASE_URL` in the backend environment before starting the server.

Backend: http://localhost:8000  
API docs: http://localhost:8000/docs

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Start the Vite development server:

```bash
npm run dev
```

Frontend: http://localhost:5173

## Deploy with Neon and Render

1. Create a PostgreSQL project in [Neon](https://neon.tech/) and copy the connection string. Keep it private.
2. Push the repository to GitHub. The repository root should contain `render.yaml` if using the Blueprint deployment described by the project.
3. In Render, choose **New → Blueprint** and select the repository.
4. Set `DATABASE_URL` to the Neon connection string when prompted.
5. After the first deployment, set `VITE_API_URL` on the frontend (`-web`) service to `https://servicedesk-pro-9z1j.onrender.com`.
6. Set `CORS_ORIGINS` on the backend (`-api`) service to `https://servicedesk-pro-1.onrender.com`.
7. Redeploy the frontend after changing `VITE_API_URL`, because Vite embeds this value during the build.
8. Open the frontend and test registration, login, and ticket operations.

API docs: https://servicedesk-pro-9z1j.onrender.com/docs

## Configuration notes

- `DATABASE_URL`: private database connection string configured in the backend environment.
- `CORS_ORIGINS`: allowed frontend origin(s) configured in the backend environment.
- `VITE_API_URL`: frontend build-time API base URL.

Render free services may spin down after inactivity, so the first request after a period without traffic can take longer. The application creates tables automatically at startup according to the current project setup. For production schema changes, add database migrations such as Alembic.

## Developer

GitHub: https://github.com/ankit-ai009
