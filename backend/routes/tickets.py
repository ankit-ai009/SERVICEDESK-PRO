from models import Ticket
from schemas.ticket import TicketIn, TicketOut
from routes.crud import crud_router

# any signed-in user can raise a ticket; only admin/technician can update; users see their own
router = crud_router("tickets", Ticket, TicketIn, TicketOut,
                     create=(), update=("admin", "technician"), own="requester_id")
