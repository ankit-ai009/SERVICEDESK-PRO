from fastapi import APIRouter, Depends
from core import db, me, guard
from services import crud_service as svc


def crud_router(name, Model, In, Out, create=(), update=(), delete=("admin",), own=None):
    """List, stats, create, patch and delete, with role limits per action.
    own: column holding the creator's id; plain 'user' accounts then only see their own rows."""
    r = APIRouter(prefix=f"/{name}", tags=[name])
    fields = set(In.model_fields)

    @r.get("", response_model=list[Out])
    def lst(status: str | None = None, s=Depends(db), u=Depends(me)):
        return svc.list_items(s, Model, u, own, status)

    @r.get("/stats")
    def stats(s=Depends(db), u=Depends(me)):
        return svc.count_by_status(s, Model)

    @r.post("", response_model=Out)
    def add(d: In, s=Depends(db), u=Depends(guard(*create))):
        return svc.create_item(s, Model, d.model_dump(), u.id, own)

    @r.patch("/{oid}", response_model=Out)
    def edit(oid: int, body: dict, s=Depends(db), u=Depends(guard(*update))):
        return svc.update_item(s, Model, oid, body, fields)

    @r.delete("/{oid}")
    def remove(oid: int, s=Depends(db), u=Depends(guard(*delete))):
        return svc.delete_item(s, Model, oid)
    return r
