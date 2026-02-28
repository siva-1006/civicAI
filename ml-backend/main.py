from fastapi import FastAPI, File, UploadFile
from ultralytics import YOLO
from PIL import Image
import io

app = FastAPI()

model = YOLO("model.pt")

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents = await file.read()
    image = Image.open(io.BytesIO(contents))

    results = model(image)

    if len(results[0].boxes) == 0:
        return {"label": "No object detected", "confidence": 0.0}

    boxes = results[0].boxes
    best_box = boxes[boxes.conf.argmax()]

    class_id = int(best_box.cls)
    confidence = float(best_box.conf)
    label = model.names[class_id]

    return {
        "label": label,
        "confidence": confidence
    }