from datetime import date
from fastapi import APIRouter, Depends, HTTPException, Query, Path, status
from sqlalchemy.orm import Session, selectinload
from sqlalchemy.exc import IntegrityError
from typing import List, Literal, Optional, Any
from pydantic import BaseModel, Field, EmailStr, ConfigDict

from app.database import get_db
from app.utils.auth import get_current_user, oauth2_scheme
from app.models.contact import Contact
from app.models.notes import Notes
from app.models.interactions import Interactions
from app.schemas.contact import ContactCreate, ContactUpdate
from app.models.users import User

contact_router = APIRouter()

# ---------- Pydantic response / request models ----------

class ContactRead(BaseModel):
    id: int
    name: str
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    status: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class NoteCreate(BaseModel):
    content: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)

class NoteRead(BaseModel):
    id: int
    content: str
    created_at: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class InteractionCreate(BaseModel):
    type: Literal["Call", "Email", "Meeting"]
    note: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class InteractionRead(BaseModel):
    id: int
    type: str
    note: Optional[str] = None
    created_at: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

# ---------- Endpoints ----------

@contact_router.get("/contacts", response_model=List[ContactRead])
def get_contacts(
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    q: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    query = db.query(Contact).filter(Contact.user_id == current_user.id)
    if q:
        like_q = f"%{q}%"
        query = query.filter((Contact.name.ilike(like_q)) | (Contact.company.ilike(like_q)))
    contacts = query.offset(offset).limit(limit).all()
    return contacts


@contact_router.get("/contacts/search", response_model=List[ContactRead])
def search_contacts(
    q: str = Query(..., min_length=1),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    like_q = f"%{q}%"
    contacts = (
        db.query(Contact)
        .filter(
            Contact.user_id == current_user.id,
            (Contact.name.ilike(like_q)) | (Contact.company.ilike(like_q)),
        )
        .offset(offset)
        .limit(limit)
        .all()
    )
    return contacts


@contact_router.get("/contacts/{contact_id}", response_model=ContactRead)
def get_contact(
    contact_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.user_id == current_user.id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Not found")
    return contact


@contact_router.post("/contacts", response_model=ContactRead, status_code=status.HTTP_201_CREATED)
def create_contact(
    contact_in: ContactCreate,
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = Contact(
        name=contact_in.name,
        email=contact_in.email,
        phone=contact_in.phone,
        company=contact_in.company,
        status=contact_in.status,
        user_id=current_user.id,
    )
    db.add(contact)
    db.commit()
    db.refresh(contact)
    return contact


@contact_router.put("/contacts/{contact_id}", response_model=ContactRead)
def update_contact(
    contact_in: ContactUpdate,
    contact_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.user_id == current_user.id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Not found")
    update_data = contact_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(contact, field, value)
    db.commit()
    db.refresh(contact)
    return contact


@contact_router.delete("/contacts/{contact_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contact(
    contact_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.user_id == current_user.id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(contact)
    db.commit()
    return


@contact_router.post("/contacts/{contact_id}/notes", response_model=NoteRead, status_code=status.HTTP_201_CREATED)
def add_note(
    note_in: NoteCreate,
    contact_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.user_id == current_user.id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")
    note = Notes(content=note_in.content, contact_id=contact.id)
    db.add(note)
    db.commit()
    db.refresh(note)
    return note


@contact_router.get("/contacts/{contact_id}/notes", response_model=List[NoteRead])
def get_notes(
    contact_id: int = Path(...),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.user_id == current_user.id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")
    notes = (
        db.query(Notes)
        .filter(Notes.contact_id == contact.id)
        .offset(offset)
        .limit(limit)
        .all()
    )
    return notes


@contact_router.post("/contacts/{contact_id}/interactions", response_model=InteractionRead, status_code=status.HTTP_201_CREATED)
def add_interaction(
    interaction_in: InteractionCreate,
    contact_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.user_id == current_user.id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")
    interaction = Interactions(
        type=interaction_in.type,
        note=interaction_in.note,
        contact_id=contact.id,
        date=date.today(),
    )
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction


@contact_router.get("/contacts/{contact_id}/interactions", response_model=List[InteractionRead])
def get_interactions(
    contact_id: int = Path(...),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.user_id == current_user.id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")
    interactions = (
        db.query(Interactions)
        .filter(Interactions.contact_id == contact.id)
        .offset(offset)
        .limit(limit)
        .all()
    )
    return interactions
