# Main FastAPI application
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import doctor, recommend, auth, schedule, appointment


app = FastAPI()

# CORS (for React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(auth.router)
app.include_router(doctor.router)
app.include_router(recommend.router)
app.include_router(schedule.router)
app.include_router(appointment.router)

@app.get("/")
def home():
    return {"message": "Doctor Recommendation API Running"}