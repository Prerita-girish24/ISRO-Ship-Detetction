from fastapi import APIRouter, HTTPException
from app.schemas.auth_schema import (
    SignupSchema,
    LoginSchema
)
from app.config.database import database
from app.utils.password_handler import (
    hash_password,
    verify_password
)
from app.utils.jwt_handler import (
    create_access_token
)

router = APIRouter()

users_collection = database["users"]


# =========================
# SIGNUP
# =========================

@router.post("/signup")
async def signup(user: SignupSchema):

    # Check existing user
    existing_user = await users_collection.find_one({
        "email": user.email
    })

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Password validation
    password = user.password

    if len(password) < 8:
        raise HTTPException(
            status_code=400,
            detail="Password must be at least 8 characters"
        )

    if not any(char.isupper() for char in password):
        raise HTTPException(
            status_code=400,
            detail="Password must contain uppercase letter"
        )

    if not any(char.islower() for char in password):
        raise HTTPException(
            status_code=400,
            detail="Password must contain lowercase letter"
        )

    if not any(char.isdigit() for char in password):
        raise HTTPException(
            status_code=400,
            detail="Password must contain a number"
        )

    # Hash password
    hashed_password = hash_password(password)

    # Save user
    new_user = {
        "email": user.email,
        "password": hashed_password
    }

    await users_collection.insert_one(new_user)

    # Generate token
    token = create_access_token({
        "email": user.email
    })

    return {
        "message": "Account created successfully",
        "access_token": token,
        "token_type": "bearer"
    }


# =========================
# LOGIN
# =========================

@router.post("/login")
async def login(user: LoginSchema):

    existing_user = await users_collection.find_one({
        "email": user.email
    })

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    valid_password = verify_password(
        user.password,
        existing_user["password"]
    )

    if not valid_password:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token({
        "email": user.email
    })

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer"
    }