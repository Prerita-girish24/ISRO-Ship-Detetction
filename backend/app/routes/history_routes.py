from fastapi import (
    APIRouter,
    Depends
)

from app.middleware.auth_middleware import (
    get_current_user
)

from app.config.database import (
    database,
    detections_collection
)

router = APIRouter()

activity_collection = database[
    "activity_logs"
]

sessions_collection = database[
    "sessions"
]


@router.get("")
async def get_history(

    current_user=Depends(
        get_current_user
    )

):

    history = []

    activities = await (

        activity_collection.find(

            {

                "user_email":
                    current_user[
                        "email"
                    ]

            }

        ).to_list(
            100
        )

    )

    for item in activities:

        history.append({

            "type":
                "Port Viewed",

            "title":
                item.get(
                    "target"
                ),

            "timestamp":
                str(
                    item.get(
                        "timestamp"
                    )
                )

        })

    detections = await (

        detections_collection.find(

            {

                "user_email":
                    current_user[
                        "email"
                    ]

            }

        ).to_list(
            100
        )

    )

    for item in detections:

        count = item.get(
            "total_detections",
            0
        )

        if count == 0:

            continue

        history.append({

            "type":
                "Detection",

            "title":
                f"Vessel detection: {count} objects",

            "timestamp":
                str(
                    item.get(
                        "timestamp"
                    )
                )

        })

    sessions = await (

        sessions_collection.find(

            {

                "user_email":
                    current_user[
                        "email"
                    ]

            }

        ).to_list(
            100
        )

    )

    for item in sessions:

        history.append({

            "type":
                "Session",

            "title":
                "Operator Login",

            "timestamp":
                str(
                    item.get(
                        "login_time"
                    )
                )

        })

    history.sort(

        key=lambda x:
            x[
                "timestamp"
            ],

        reverse=True

    )

    return {

        "history":
            history

    }