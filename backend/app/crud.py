from sqlalchemy.orm import Session
from . import models

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user):
    db_user = models.User(name=user.name, email=user.email, password=user.password, role=user.role)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_events(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Event).offset(skip).limit(limit).all()

def get_event(db: Session, event_id: int):
    return db.query(models.Event).filter(models.Event.id == event_id).first()

def create_event(db: Session, event):
    db_event = models.Event(**event.dict())
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event

def update_event(db: Session, event_id: int, data):
    ev = get_event(db, event_id)
    if not ev:
        return None
    for key, value in data.items():
        setattr(ev, key, value)
    db.commit()
    db.refresh(ev)
    return ev

def delete_event(db: Session, event_id: int):
    ev = get_event(db, event_id)
    if not ev:
        return False
    db.delete(ev)
    db.commit()
    return True
