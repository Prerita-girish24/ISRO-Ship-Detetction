from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from ultralytics import YOLO

from PIL import Image
import numpy as np

import shutil
import os

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Uploads folder
UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Serve uploads folder
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Load YOLO model
model = YOLO("../model/model.pt")


@app.get("/")
def home():
    return {
        "message": "HarborIQ YOLO Backend Running"
    }


@app.post("/detect")
async def detect(file: UploadFile = File(...)):

    file_path = f"{UPLOAD_FOLDER}/{file.filename}"

    # Save uploaded image
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Convert image
    image = Image.open(file_path).convert("RGB")
    image_array = np.array(image)

    # Run YOLO detection
    results = model.predict(
    source=image_array,
    conf=0.10,
    imgsz=640
)

    result = results[0]

    # Save result image
    result_path = f"{UPLOAD_FOLDER}/result_{file.filename}"

    result.save(filename=result_path)

    # Extract detections
    detections = []

    if result.boxes is not None:

        for box in result.boxes:

            confidence = float(box.conf[0])

            class_id = int(box.cls[0])

            class_name = model.names[class_id]

            detections.append({
                "class": class_name,
                "confidence": round(confidence * 100, 2)
            })

    return {
        "result_image": f"/uploads/result_{file.filename}",
        "total_detections": len(detections),
        "detections": detections
    }