import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core import Base, engine
import models  # noqa: F401  (registers tables)
from routes.auth import auth_router
from routes.tickets import router as tickets


app = FastAPI(title="ServiceDesk Pro API")

origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(engine)

# roles: admin (everything), technician (work tickets), user (raise and see own tickets)
app.include_router(auth_router("user", ("admin", "technician", "user")))
app.include_router(tickets)

@app.get("/health")
def health():
    return {"ok": True}
