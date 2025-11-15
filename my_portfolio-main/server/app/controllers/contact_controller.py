from fastapi import HTTPException
from app.models.contact import Contact
from app.config import settings

def save_contact(data: Contact):
    try:
        if settings["db"] is None:
            # If database is not available, just return success (for demo purposes)
            print(f"Contact form submission (DB not available): {data.dict()}")
            return {"message": "Message received (demo mode - database not configured)"}
        
        settings["db"].contacts.insert_one(data.dict())
        return {"message": "Message received"}
    except Exception as e:
        print(f"Error saving contact: {e}")
        raise HTTPException(status_code=500, detail="Failed to save message")
