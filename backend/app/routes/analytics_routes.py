from fastapi import (
    APIRouter,
    Depends
)

from app.middleware.auth_middleware import (
    get_current_user
)

from app.config.database import (
    detections_collection,
    database
)

router = APIRouter()

activity_collection = database[
    "activity_logs"
]

sessions_collection = database[
    "sessions"
]


@router.get(
    "/profile-stats"
)
async def get_profile_stats(

    current_user=Depends(
        get_current_user
    )

):

    active_sessions = await (

        sessions_collection.count_documents(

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

    detections = await (

        detections_collection.count_documents(

            {

                "user_email":
                    current_user[
                        "email"
                    ]

            }

        )

    )

    ports = await (

        activity_collection.count_documents(

            {

                "user_email":
                    current_user[
                        "email"
                    ],

                "action":
                    "view_port"

            }

        )

    )

    return {

        "portsExplored":
            ports,

        "detectionsAnalyzed":
            detections,

        "activeSessions":
            active_sessions

    }