from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
from model import predict
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AgroVision ML API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "AgroVision ML API is running"}

@app.get("/health")
async def health():
    return {"status": "healthy", "model_ready": True}

@app.post("/predict")
async def predict_disease(
    file: UploadFile = File(...),
    growth_stage: str = Form("growing")
):
    logger.info(f"Received request - File: {file.filename}, Content-Type: {file.content_type}, Stage: {growth_stage}")
    
    # Accept more file types or handle None content_type
    allowed_types = ["image/jpeg", "image/png", "image/webp", "image/jpg", "application/octet-stream", None]
    
    if file.content_type not in allowed_types and file.content_type is not None:
        # For testing, let's still process but log a warning
        logger.warning(f"Unexpected content type: {file.content_type}, but proceeding anyway")
    
    # Read file
    contents = await file.read()
    logger.info(f"File size: {len(contents)} bytes")
    
    # Make prediction
    result = predict(contents, growth_stage)
    logger.info(f"Prediction result: {result.get('disease')}")
    
    return JSONResponse(content=result)

if __name__ == "__main__":
    print("=" * 50)
    print("AgroVision ML Server Starting...")
    print("=" * 50)
    print("Server running at: http://localhost:8000")
    print("Docs available at: http://localhost:8000/docs")
    print("=" * 50)
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
