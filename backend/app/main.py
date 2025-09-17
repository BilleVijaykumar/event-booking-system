from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from . import models
from .routes import auth_routes, event_routes

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Event Management API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_routes.router, prefix="/auth", tags=["auth"])
app.include_router(event_routes.router, prefix="/events", tags=["events"])

@app.get("/")
def root():
    return {"message": "Event Management API"}
