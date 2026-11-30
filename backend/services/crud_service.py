from fastapi import HTTPException
from sqlalchemy import func


def _get(s, Model, oid):
    o = s.get(Model, oid)
    if not o:
        raise HTTPException(404, "Not found.")
    return o

def list_items(s, Model, user, own=None, status=None):
    q = s.query(Model)
    if own and user.role == "user":  # plain users only see rows they created
        q = q.filter(getattr(Model, own) == user.id)
    if status:
        q = q.filter(Model.status == status)
    return q.order_by(Model.id.desc()).all()

def count_by_status(s, Model):
    return dict(s.query(Model.status, func.count()).group_by(Model.status).all())

def create_item(s, Model, data, owner_id=None, own=None):
    o = Model(**data, **({own: owner_id} if own else {}))
    s.add(o); s.commit(); s.refresh(o)
    return o

def update_item(s, Model, oid, body, allowed):
    o = _get(s, Model, oid)
    for k, v in body.items():
        if k in allowed:
            setattr(o, k, v)
    s.commit(); s.refresh(o)
    return o

def delete_item(s, Model, oid):
    s.delete(_get(s, Model, oid)); s.commit()
    return {"deleted": oid}
