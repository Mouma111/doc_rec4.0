from fastapi import APIRouter, HTTPException, Depends
from app.utils.auth import create_access_token, verify_token
from app.utils.user_handler import load_users, save_users
import uuid

router = APIRouter()

@router.post("/signup")
def signup(user: dict):
    users = load_users()

    if any(u["username"] == user["username"] for u in users):
        raise HTTPException(status_code=400, detail="User exists")

    user["id"] = str(uuid.uuid4())
    users.append(user)
    save_users(users)

    return {"message": "User created"}

@router.post("/login")
def login(credentials: dict):
    users = load_users()

    for u in users:
        if u["username"] == credentials.get("username") and u["password"] == credentials.get("password"):
            token = create_access_token({
                "sub": u["id"],
                "role": u["role"]
            })
            return {"access_token": token, "role": u["role"]}

    raise HTTPException(status_code=401, detail="Invalid credentials")