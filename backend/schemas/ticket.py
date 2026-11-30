import datetime as dt
from pydantic import BaseModel, ConfigDict


class TicketIn(BaseModel):
    title: str
    description: str = ""
    priority: str = "medium"
    status: str = "open"
    assignee_id: int | None = None
    resolution: str = ""


class TicketOut(TicketIn):
    model_config = ConfigDict(from_attributes=True)
    id: int
    requester_id: int | None
    created_at: dt.datetime
