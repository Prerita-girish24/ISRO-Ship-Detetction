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

from app.config.database import (
    conversations_collection,
    messages_collection
)

router = APIRouter()


# =========================
# CREATE CONVERSATION
# =========================

@router.post("/create")
async def create_conversation(
    current_user: dict = Depends(
        get_current_user
    )
):

    now = datetime.utcnow().isoformat()

    conversation = {

        "user_email":
            current_user["email"],

        "title":
            "New Operation",

        "created_at":
            now,

        "updated_at":
            now
    }

    result = await conversations_collection.insert_one(
        conversation
    )

    return {
        "id": str(result.inserted_id),
        "title": "New Operation"
    }


# =========================
# GET ALL CONVERSATIONS
# =========================

@router.get("/")
async def get_conversations(
    current_user: dict = Depends(
        get_current_user
    )
):

    conversations = []

    cursor = conversations_collection.find(
        {
            "user_email":
                current_user["email"]
        }
    ).sort("updated_at", -1)

    async for conversation in cursor:

        conversations.append({

            "id":
                str(conversation["_id"]),

            "title":
                conversation["title"],

            "created_at":
                conversation["created_at"],

            "updated_at":
                conversation["updated_at"]
        })

    return conversations


# =========================
# GET CONVERSATION MESSAGES
# =========================

@router.get("/{conversation_id}")
async def get_conversation_messages(
    conversation_id: str,
    current_user: dict = Depends(
        get_current_user
    )
):

    conversation = await conversations_collection.find_one(
        {
            "_id":
                ObjectId(conversation_id),

            "user_email":
                current_user["email"]
        }
    )

    if not conversation:

        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    messages = []

    cursor = messages_collection.find(
        {
            "conversation_id":
                conversation_id
        }
    ).sort("timestamp", 1)

    async for message in cursor:

        messages.append({

            "role":
                message["role"],

            "content":
                message["content"],

            "timestamp":
                message["timestamp"]
        })

    return {

        "id":
            str(conversation["_id"]),

        "title":
            conversation["title"],

        "messages":
            messages
    }


# =========================
# DELETE CONVERSATION
# =========================

@router.delete("/{conversation_id}")
async def delete_conversation(
    conversation_id: str,
    current_user: dict = Depends(
        get_current_user
    )
):

    conversation = await conversations_collection.find_one(
        {
            "_id":
                ObjectId(conversation_id),

            "user_email":
                current_user["email"]
        }
    )

    if not conversation:

        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    await conversations_collection.delete_one(
        {
            "_id":
                ObjectId(conversation_id)
        }
    )

    await messages_collection.delete_many(
        {
            "conversation_id":
                conversation_id
        }
    )

    return {
        "message":
            "Conversation deleted"
    }