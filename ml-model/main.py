from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
from model import AgroVisionModel
from stage_aware import StageAwarePredictor
from disease_info import DISEASE_DATABASE
from config import Config

app = FastAPI(title="AgroVision ML API v2", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = AgroVisionModel()
stage_predictor = StageAwarePredictor()
config = Config()
model_loaded = False

@app.on_event("startup")
async def startup_event():
    global model_loaded
    try:
        model.load_model()
        model_loaded = True
        print("SUCCESS: Model loaded successfully")
    except Exception as e:
        print(f"WARNING: No trained model found ({e}). Run train.py first")

@app.get("/health")
async def health():
    return {
        "status": "ok",
        "model_loaded": model_loaded,
        "growth_stages": config.GROWTH_STAGES
    }

@app.post("/predict")
async def predict_disease(
    file: UploadFile = File(...),
    growth_stage: str = Form("growing")
):
    if growth_stage not in config.GROWTH_STAGES:
        raise HTTPException(status_code=400, detail=f"Invalid stage. Use: {config.GROWTH_STAGES}")
    
    image_bytes = await file.read()
    
    if model_loaded:
        prediction = model.predict_with_stage(image_bytes, growth_stage)
        disease_info = DISEASE_DATABASE.get(prediction['class_id'])
        
        if not disease_info:
            # Handle case where predicted class is not in database
            return JSONResponse(content={
                "disease": f"Unknown ({prediction['class_id']})",
                "severity": "Unknown",
                "confidence": prediction['confidence'],
                "suggestions": ["Consult a local agricultural expert."],
                "description": "This disease class was not found in our text database.",
                "class_id": prediction['class_id'],
                "growth_stage": growth_stage,
                "model_version": "2.0.0"
            })

        enhanced = stage_predictor.enhance_prediction(prediction, growth_stage, disease_info)
        
        return JSONResponse(content={
            "disease": disease_info["display_name"],
            "severity": enhanced['severity'],
            "confidence": enhanced['confidence'],
            "suggestions": enhanced['suggestions'],
            "description": disease_info["description"],
            "class_id": prediction['class_id'],
            "growth_stage": growth_stage,
            "model_version": "2.0.0"
        })
    else:
        # Fallback to old model rule-based logic
        try:
            from model_fallback import predict as fallback_predict
            result = fallback_predict(image_bytes, growth_stage)
            result["model_version"] = "1.0.0 (Fallback)"
            return JSONResponse(content=result)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Both main model and fallback failed: {e}")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
