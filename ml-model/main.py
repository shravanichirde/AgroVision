"""
AgroVision ML API - FastAPI Application
Exposes the disease prediction model via REST API.
"""

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from model import predict

app = FastAPI(
    title="AgroVision ML API",
    description="Crop disease detection API using computer vision",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"service": "AgroVision ML API", "status": "running"}


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/predict")
async def predict_disease(
    file: UploadFile = File(...),
    crop_stage: str = Form("growing")
):
    """
    Predict crop disease from an uploaded image.
    
    - **file**: Image file (JPG, PNG, WebP)
    - **crop_stage**: One of 'seed', 'growing', 'harvesting'
    
    Returns disease name, severity, confidence, and treatment suggestions.
    """
    # Validate file type
    allowed_types = ["image/jpeg", "image/png", "image/webp", "image/jpg"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Only JPG, PNG, and WebP images are accepted."
        )

    # Validate crop stage
    valid_stages = ["seed", "growing", "harvesting"]
    if crop_stage not in valid_stages:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid crop stage. Must be one of: {', '.join(valid_stages)}"
        )

    # Read image bytes
    image_bytes = await file.read()
    
    if len(image_bytes) == 0:
        raise HTTPException(status_code=400, detail="Empty file uploaded.")

    # Run prediction
    result = predict(image_bytes, crop_stage)

    return result


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
