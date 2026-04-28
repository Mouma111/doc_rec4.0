from fastapi import APIRouter, Depends
from app.utils.user_handler import load_users, save_users
from app.utils.auth import admin_only

router = APIRouter()

# 👀 Get pending doctors
@router.get("/pending-doctors")
def get_pending(user=Depends(admin_only)):
    users = load_users()
    return [u for u in users if u["role"] == "doctor" and u["status"] == "pending"]


# ✅ Approve doctor
@router.put("/approve-doctor/{doctor_id}")
def approve_doctor(doctor_id: str, user=Depends(admin_only)):
    users = load_users()

    for u in users:
        if u["id"] == doctor_id:
            u["status"] = "approved"

    save_users(users)
    return {"message": "Doctor approved"}


# ❌ Reject doctor
@router.put("/reject-doctor/{doctor_id}")
def reject_doctor(doctor_id: str, data: dict, user=Depends(admin_only)):
    users = load_users()

    for u in users:
        if u["id"] == doctor_id:
            u["status"] = "rejected"
            u["rejection_reason"] = data.get("reason", "")

    save_users(users)
    return {"message": "Doctor rejected"}