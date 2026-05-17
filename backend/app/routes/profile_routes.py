from fastapi import APIRouter, Depends
from app.config.database import database
from app.schemas.profile_schema import ProfileSchema
from app.middleware.auth_middleware import (
    get_current_user
)

router = APIRouter()

profiles_collection = database["profiles"]


# =========================
# GET PROFILE
# =========================

@router.get("/me")
async def get_my_profile(
    current_user=Depends(get_current_user)
):

    profile = await profiles_collection.find_one({
        "email": current_user["email"]
    })

    if not profile:

        return {
            "message": "Profile not found"
        }

    profile["_id"] = str(profile["_id"])

    return profile


# =========================
# SAVE PROFILE
# =========================

@router.post("/save")
async def save_profile(
    profile_data: ProfileSchema,
    current_user=Depends(get_current_user)
):

    profile_data = profile_data.model_dump()
    
    # REMOVE _id IF IT EXISTS
    profile_data.pop("_id", None)

    # FORCE EMAIL FROM JWT
    profile_data["email"] = current_user["email"]

    existing_profile = await profiles_collection.find_one({
        "email": current_user["email"]
    })

    if existing_profile:

        await profiles_collection.update_one(
            {
                "email": current_user["email"]
            },
            {
                "$set": profile_data
            }
        )

        return {
            "message": "Profile updated successfully"
        }

    else:

        await profiles_collection.insert_one(
            profile_data
        )

        return {
            "message": "Profile created successfully"
        }