"""Database, settings and auth dependencies shared by every route."""
import os, datetime as dt
import jwt
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

url = os.getenv("DATABASE_URL", "sqlite:///./dev.db")  # Neon URL in production
if url.startswith("postgres"):
    url = "postgresql+psycopg2://" + url.split("://", 1)[1]
engine = create_engine(url, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()
SECRET = os.getenv("SECRET_KEY", "dev-secret-change-me")
oauth = OAuth2PasswordBearer(tokenUrl="auth/login")
now = lambda: dt.datetime.now(dt.timezone.utc).replace(tzinfo=None)

def db():
    s = SessionLocal()
    try:
        yield s
    finally:
        s.close()

def me(token=Depends(oauth), s=Depends(db)):
    from models.user import User  # imported here to avoid a circular import
    try:
        uid = int(jwt.decode(token, SECRET, ["HS256"])["sub"])
    except Exception:
        raise HTTPException(401, "Session expired. Sign in again.")
    u = s.get(User, uid)
    if not u:
        raise HTTPException(401, "Account not found.")
    return u

def guard(*roles):
    """Any signed-in user if no roles given, otherwise only those roles."""
    def dep(u=Depends(me)):
        if roles and u.role not in roles:
            raise HTTPException(403, "Your role can't do this.")
        return u
    return dep
