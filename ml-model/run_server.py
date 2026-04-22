from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
from model import predict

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
    return {"service": "AgroVision ML API", "status": "running"}

@app.get("/health")
async def health():
    return {"status": "ok", "service": "running"}

@app.post("/predict")
async def predict_disease(
    file: UploadFile = File(...),
    growth_stage: str = Form("growing")
):
    # Validate file type
    if file.content_type not in ["image/jpeg", "image/png", "image/webp", "image/jpg"]:
        raise HTTPException(status_code=400, detail="Invalid file type")
    
    # Read and predict
    image_bytes = await file.read()
    result = predict(image_bytes, growth_stage)
    
    return JSONResponse(content=result)

if __name__ == "__main__":
    print("=" * 50)
    print("AgroVision ML Server Starting...")
    print("=" * 50)
    print("Server will run at: http://localhost:8000")
    print("Health check: http://localhost:8000/health")
    print("Prediction endpoint: POST http://localhost:8000/predict")
    print("=" * 50)
    uvicorn.run(app, host="0.0.0.0", port=8000)
