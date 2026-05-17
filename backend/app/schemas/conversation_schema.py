from typing import List
from pydantic import BaseModel


class ConversationCreateResponse(
    BaseModel
):
    id: str
    title: str


class ConversationResponse(
    BaseModel
):
    id: str
    title: str
    created_at: str
    updated_at: str


class MessageResponse(
    BaseModel
):
    role: str
    content: str
    timestamp: str


class ConversationMessagesResponse(
    BaseModel
):
    id: str
    title: str
    messages: List[MessageResponse]