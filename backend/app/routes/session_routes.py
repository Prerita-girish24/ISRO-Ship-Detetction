from fastapi import (
    APIRouter,
    Depends
)

from datetime import datetime

from app.config.database import (
    database
)

from app.middleware.auth_middleware import (
    get_current_user
)

router = APIRouter()

sessions_collection = database[
    "sessions"
]


@router.post(
    "/start"
)
async def start_session(

    current_user=Depends(
        get_current_user
    )

):

    existing = await (
        sessions_collection.find_one(
            {
                "user_email":
                    current_user[
                        "email"
                    ],

                "active":
                    True
            }
        )
    )

    if existing:

        return {
            "message":
                "session exists"
        }

    session_doc = {

        "user_email":
            current_user[
                "email"
            ],

        "login_time":
            datetime.utcnow(),

        "active":
            True

    }

    await sessions_collection.insert_one(
        session_doc
    )

    return {
        "message":
            "started"
    }


@router.post(
    "/end"
)
async def end_session(

    current_user=Depends(
        get_current_user
    )

):

    await sessions_collection.update_many(

        {
            "user_email":
                current_user[
                    "email"
                ],

            "active":
                True
        },

        {
            "$set": {

                "active":
                    False,

                "logout_time":
                    datetime.utcnow()

            }
        }

    )

    return {
        "message":
            "ended"
    }