import datetime as dt
import bcrypt, jwt
from fastapi import HTTPException
from core import SECRET
from models.user import User


def public(u):
    return {"id": u.id, "name": u.name, "email": u.email, "role": u.role}

def create_token(u):
    exp = dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=12)
    return jwt.encode({"sub": str(u.id), "exp": exp}, SECRET, "HS256")

def register_user(s, d, default_role):
    if s.query(User).filter_by(email=d.email).first():
        raise HTTPException(400, "That email is already registered.")
    first = s.query(User).count() == 0  # the first account becomes admin
    pw = bcrypt.hashpw(d.password.encode(), bcrypt.gensalt()).decode()
    u = User(name=d.name, email=d.email, password_hash=pw, role="admin" if first else default_role)
    s.add(u); s.commit()
    return {"access_token": create_token(u), "user": public(u)}

def authenticate(s, email, password):
    u = s.query(User).filter_by(email=email).first()
    if not u or not bcrypt.checkpw(password.encode(), u.password_hash.encode()):
        raise HTTPException(401, "Wrong email or password.")
    return {"access_token": create_token(u), "user": public(u)}

def list_users(s):
    return [public(x) for x in s.query(User).order_by(User.name)]

def set_role(s, uid, role, allowed):
    u = s.get(User, uid)
    if not u:
        raise HTTPException(404, "User not found.")
    if role in allowed:
        u.role = role
    s.commit()
    return public(u)
