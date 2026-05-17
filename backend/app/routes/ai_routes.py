import traceback

from datetime import datetime

from bson import ObjectId

from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from app.middleware.auth_middleware import (
    get_current_user
)

from app.schemas.ai_schema import (
    ChatRequest,
    ChatResponse
)

from app.services.ai_service import (
    generate_ai_response
)

from app.config.database import (
    conversations_collection,
    messages_collection
)

router = APIRouter()


# =========================
# CHAT WITH AI
# =========================

@router.post(
    "/chat",
    response_model=ChatResponse
)
async def chat_with_ai(
    payload: ChatRequest,
    current_user: dict = Depends(
        get_current_user
    )
):

    try:

        # =========================
        # VERIFY CONVERSATION
        # =========================

        conversation = await conversations_collection.find_one(
            {
                "_id": ObjectId(
                    payload.conversation_id
                ),

                "user_email":
                    current_user["email"]
            }
        )

        if not conversation:

            raise HTTPException(
                status_code=404,
                detail="Conversation not found"
            )

        print("\n========== AI REQUEST ==========")
        print(payload.messages)
        print("================================\n")

        # =========================
        # STORE USER MESSAGE
        # =========================

        latest_user_message = None

        for msg in reversed(payload.messages):

            if msg.role == "user":

                latest_user_message = msg

                break

        if latest_user_message:

            await messages_collection.insert_one({

                "conversation_id":
                    payload.conversation_id,

                "role":
                    "user",

                "content":
                    latest_user_message.content,

                "timestamp":
                    datetime.utcnow().isoformat()
            })

        # =========================
        # GENERATE AI RESPONSE
        # =========================

        response = await generate_ai_response(
            payload.messages
        )

        # =========================
        # STORE ASSISTANT MESSAGE
        # =========================

        await messages_collection.insert_one({

            "conversation_id":
                payload.conversation_id,

            "role":
                "assistant",

            "content":
                response,

            "timestamp":
                datetime.utcnow().isoformat()
        })

        # =========================
        # AUTO UPDATE TITLE
        # =========================

        if (
            conversation["title"] ==
            "New Operation"
        ):

            if latest_user_message:

                title = (
                    latest_user_message.content[:30]
                )

                if (
                    len(
                        latest_user_message.content
                    ) > 30
                ):
                    title += "..."

                await conversations_collection.update_one(
                    {
                        "_id":
                            ObjectId(
                                payload.conversation_id
                            )
                    },
                    {
                        "$set": {
                            "title": title
                        }
                    }
                )

        # =========================
        # UPDATE ACTIVITY TIME
        # =========================

        await conversations_collection.update_one(
            {
                "_id":
                    ObjectId(
                        payload.conversation_id
                    )
            },
            {
                "$set": {
                    "updated_at":
                        datetime.utcnow().isoformat()
                }
            }
        )

        return {
            "response": response
        }

    except HTTPException as e:

        print("\n========== HTTP ERROR ==========")
        print(str(e.detail))
        print("================================\n")

        raise e

    except Exception:

        print("\n========== AI ROUTE ERROR ==========")

        traceback.print_exc()

        print("====================================\n")

        raise HTTPException(
            status_code=500,
            detail="Unexpected AI service failure."
        )