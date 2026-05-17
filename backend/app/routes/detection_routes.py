import os
import shutil
import uuid

from datetime import datetime

import numpy as np

from PIL import Image

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException,
    Depends
)

from ultralytics import YOLO

from app.middleware.auth_middleware import (
    get_current_user
)

from app.config.database import (
    detections_collection
)

router = APIRouter()

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

model = YOLO(
    "../model/model.pt"
)


@router.post("/detect")
async def detect_vessels(

    file: UploadFile = File(...),

    current_user: dict = Depends(
        get_current_user
    )

):

    try:

        if not file.content_type.startswith(
            "image/"
        ):

            raise HTTPException(

                status_code=400,

                detail=
                "Only image uploads allowed"

            )

        unique_id = str(
            uuid.uuid4()
        )

        filename = (
            f"{unique_id}_{file.filename}"
        )

        file_path = os.path.join(

            UPLOAD_FOLDER,

            filename

        )

        with open(
            file_path,
            "wb"
        ) as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        image = Image.open(
            file_path
        ).convert("RGB")

        image_array = np.array(
            image
        )

        results = model.predict(

            source=image_array,

            conf=0.10,

            imgsz=640

        )

        result = results[0]

        result_filename = (
            f"result_{filename}"
        )

        result_path = os.path.join(

            UPLOAD_FOLDER,

            result_filename

        )

        result.save(
            filename=result_path
        )

        detections = []

        if result.boxes is not None:

            for box in result.boxes:

                confidence = float(
                    box.conf[0]
                )

                class_id = int(
                    box.cls[0]
                )

                class_name = model.names[
                    class_id
                ]

                detections.append({

                    "class_name":
                        class_name,

                    "confidence":
                        round(
                            confidence * 100,
                            2
                        )

                })

        detection_doc = {

            "user_email":
                current_user[
                    "email"
                ],

            "image_name":
                filename,

            "result_image":
                f"/uploads/{result_filename}",

            "total_detections":
                len(
                    detections
                ),

            "detections":
                detections,

            "timestamp":
                datetime.utcnow()

        }

        await detections_collection.insert_one(
            detection_doc
        )

        return {

            "result_image":
                f"/uploads/{result_filename}",

            "total_detections":
                len(
                    detections
                ),

            "detections":
                detections

        }

    except Exception as e:

        print(
            str(e)
        )

        raise HTTPException(

            status_code=500,

            detail=
            "Detection failed"

        )