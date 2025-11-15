from fastapi import APIRouter
from app.models.contact import Contact
from app.controllers.contact_controller import save_contact

router = APIRouter()

@router.get("/")
def contact_test():
    return {"message": "Contact API endpoint is working!"}

@router.post("/")
def contact_handler(data: Contact):
    return save_contact(data)
