# ServiceDesk Pro

IT support tickets, technician assignment, and incident tracking.

**Stack:** FastAPI, Pydantic, SQLAlchemy, PostgreSQL (Neon), React + Vite, Tailwind CSS, HTML5, JavaScript (ES2023). Hosted on Render.

## Run locally
```bash
cd backend && pip install -r requirements.txt && uvicorn main:app --reload   # uses SQLite unless DATABASE_URL is set
cd frontend && npm install && npm run dev                                      # http://localhost:5173
```
API docs: http://localhost:8000/docs. The first account you register becomes **admin**.

## Deploy: Neon + Render
1. **Neon:** create a project at neon.tech, then copy the connection string (it ends in `?sslmode=require`).
2. Push this folder to its own GitHub repo (the repo root must contain `render.yaml`).
3. **Render:** New > Blueprint > pick the repo. When prompted, set `DATABASE_URL` to the Neon string. Leave `CORS_ORIGINS` and `VITE_API_URL` blank for now, then create.
4. After the first deploy, set `VITE_API_URL` on the `-web` service to the API's URL and `CORS_ORIGINS` on the `-api` service to the web URL. Redeploy the web service (Vite bakes the URL in at build time).
5. Open the web URL, register (you become admin), and promote other users with `PATCH /users/{id}` `{"role": "..."}` from `/docs`.

Free Render services sleep after inactivity, so the first request can take about 30 seconds.
Tables are created automatically at startup. Add Alembic before changing the schema in production.

## Structure
```
render.yaml  .gitignore  README.md
backend/   main.py (app + wiring)  core.py (DB, auth, CRUD helper)  requirements.txt  .env.example
           models/ticket.py, schemas/ticket.py, routes/tickets.py
frontend/  index.html  package.json  vite.config.js  tailwind.config.js  postcss.config.js  .env.example
           src/  main.jsx  App.jsx  config.js (branding + resources)  styles.css  api.js
                 components/ (Auth, Shell)  pages/ (Dashboard, Resource)  assets/ (favicon)
```
To add a resource: create its model, schema and route on the backend, include the router in `main.py`, then add an entry to `resources` in `frontend/src/config.js`.

## Project structure
```
backend/
├── main.py            # app, CORS, router registration
├── core.py            # DB engine, settings, auth dependencies
├── __init__.py
├── requirements.txt
├── models/            # SQLAlchemy tables (one file per table)
├── schemas/           # Pydantic request/response models
├── routes/            # FastAPI routers (auth, generic CRUD, one per resource)
└── services/          # business logic: auth_service, crud_service
frontend/
├── index.html, package.json, vite.config.js, tailwind.config.js, postcss.config.js
└── src/
    ├── main.jsx, App.jsx, config.js, styles.css, api.js
    ├── components/    # Auth, Topbar, Badge, TicketDrawer, NewTicket
    ├── pages/         # Dashboard, Tickets, Board
    ├── utils.js       # SLA rules, sorting, CSV export
    └── assets/        # favicon.svg
```
