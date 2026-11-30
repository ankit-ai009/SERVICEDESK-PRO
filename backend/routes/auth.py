from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm
from core import db, me, guard
from schemas.user import Register
from services import auth_service as svc


def auth_router(default_role, roles):
    r = APIRouter(tags=["auth"])

    @r.post("/auth/register")
    def register(d: Register, s=Depends(db)):
        return svc.register_user(s, d, default_role)

    @r.post("/auth/login")
    def login(f: OAuth2PasswordRequestForm = Depends(), s=Depends(db)):
        return svc.authenticate(s, f.username, f.password)

    @r.get("/users")
    def users(s=Depends(db), u=Depends(me)):
        return svc.list_users(s)

    @r.patch("/users/{uid}")
    def set_role(uid: int, body: dict, s=Depends(db), a=Depends(guard("admin"))):
        return svc.set_role(s, uid, body.get("role"), roles)
    return r
