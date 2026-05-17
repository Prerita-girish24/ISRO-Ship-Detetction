from pydantic import BaseModel
from typing import List
from datetime import datetime


class DetectionItem(BaseModel):
    class_name: str
    confidence: float


class DetectionSchema(BaseModel):
    user_email: str

    image_name: str

    result_image: str

    total_detections: int

    detections: List[DetectionItem]

    created_at: datetime