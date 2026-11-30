from core import Base, Column, Integer, String, DateTime, ForeignKey, now


class Ticket(Base):
    __tablename__ = "tickets"
    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    description = Column(String, default="")
    priority = Column(String, default="medium")
    status = Column(String, default="open")
    requester_id = Column(Integer, ForeignKey("users.id"))
    assignee_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    resolution = Column(String, default="")
    created_at = Column(DateTime, default=now)
