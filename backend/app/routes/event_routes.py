from fastapi import APIRouter, Depends, HTTPException, Header
from typing import Optional
from sqlalchemy.orm import Session
from .. import schemas, crud, auth
from ..database import get_db

router = APIRouter()

def get_current_user(authorization: Optional[str] = Header(None), db: Session = Depends(get_db)):
    if not authorization:
        return None
    token = authorization.split("Bearer ")[-1]
    payload = auth.decode_token(token)
    if not payload:
        return None
    email = payload.get("sub")
    user = crud.get_user_by_email(db, email)
    return user

def admin_required(user=Depends(get_current_user)):
    if not user or user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin privileges required")
    return user

@router.get("/", response_model=list[schemas.EventOut])
def list_events(db: Session = Depends(get_db)):
    return crud.get_events(db)

@router.post("/", response_model=schemas.EventOut)
def create_event(event: schemas.EventCreate, user=Depends(admin_required), db: Session = Depends(get_db)):
    return crud.create_event(db, event)

@router.get("/{event_id}", response_model=schemas.EventOut)
def get_event(event_id: int, db: Session = Depends(get_db)):
    ev = crud.get_event(db, event_id)
    if not ev:
        raise HTTPException(status_code=404, detail="Event not found")
    return ev

@router.put("/{event_id}", response_model=schemas.EventOut)
def update_event(event_id: int, event: schemas.EventCreate, user=Depends(admin_required), db: Session = Depends(get_db)):
    updated = crud.update_event(db, event_id, event.dict())
    if not updated:
        raise HTTPException(status_code=404, detail="Event not found")
    return updated

@router.delete("/{event_id}")
def delete_event(event_id: int, user=Depends(admin_required), db: Session = Depends(get_db)):
    ok = crud.delete_event(db, event_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Event not found")
    return {"deleted": True}
