from fastapi import (
    APIRouter,
    Depends
)

from datetime import datetime

from app.middleware.auth_middleware import (
    get_current_user
)

from app.config.database import (
    database
)

router = APIRouter()

activity_collection = database[
    "activity_logs"
]


@router.post("/log")
async def log_activity(

    activity: dict,

    current_user=Depends(
        get_current_user
    )

):

    print("\n=== ACTIVITY LOG ===")
    print(activity)
    print(current_user)
    print("====================\n")

    activity_doc = {

        "user_email":
            current_user["email"],

        "action":
            activity.get(
                "action"
            ),

        "target":
            activity.get(
                "target"
            ),

        "timestamp":
            datetime.utcnow()

    }

    result = await activity_collection.insert_one(
        activity_doc
    )

    print(
        "INSERTED:",
        result.inserted_id
    )

    return {
        "message":
            "logged"
    }