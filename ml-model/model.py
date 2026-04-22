import io
from PIL import Image
from disease_info import DISEASE_DATABASE
import google.generativeai as genai

# Configure Gemini with your API key
GEMINI_API_KEY = ""  # Replace with your actual key
genai.configure(api_key=GEMINI_API_KEY)

# Use Gemini 1.5 Flash (fast, free, good for vision)
model = genai.GenerativeModel('gemini-1.5-flash')

def analyze_with_gemini(image_bytes):
    """Send image to Google Gemini for plant disease analysis"""
    
    # Load image
    img = Image.open(io.BytesIO(image_bytes))
    
    # The prompt for Gemini
    prompt = """You are a plant disease detection expert. Analyze this plant image and return ONLY a JSON response with these exact fields:
    {
        "disease": "name of the disease or 'Healthy' if no disease",
        "confidence": 0.0 to 1.0,
        "severity": "Low/Medium/High",
        "symptoms": ["symptom1", "symptom2"],
        "treatment": ["treatment1", "treatment2"],
        "prevention": ["tip1", "tip2"]
    }
    Do not include any other text or explanation. Only the JSON."""
    
    try:
        # Send image to Gemini
        response = model.generate_content([prompt, img])
        
        if response.text:
            # Parse the JSON response
            import json
            # Clean the response (remove markdown if present)
            text = response.text.strip()
            if text.startswith('`json'):
                text = text[7:]
            if text.endswith('`'):
                text = text[:-3]
            
            analysis = json.loads(text)
            
            return {
                "disease": analysis.get('disease', 'Unknown'),
                "confidence": float(analysis.get('confidence', 0.7)),
                "severity": analysis.get('severity', 'Medium'),
                "suggestions": analysis.get('treatment', []) + analysis.get('prevention', []),
                "symptoms": analysis.get('symptoms', []),
                "source": "Google Gemini AI"
            }
        else:
            print("Gemini returned empty response")
            return None
            
    except Exception as e:
        print(f"Gemini Exception: {e}")
        return None

def predict(image_bytes, crop_stage='growing'):
    """Main prediction function - uses Google Gemini AI"""
    
    print(f"[DEBUG] Sending image to Google Gemini for analysis...")
    
    # Try Gemini AI
    result = analyze_with_gemini(image_bytes)
    
    if result:
        # Try to match with your disease database
        for class_id, info in DISEASE_DATABASE.items():
            if result['disease'].lower() in class_id.lower() or class_id.lower() in result['disease'].lower():
                return {
                    "disease": info["display_name"],
                    "severity": result['severity'],
                    "confidence": result['confidence'],
                    "suggestions": result['suggestions'] + info["suggestions"],
                    "description": f"AI Detected: {result['disease']}. Symptoms: {', '.join(result.get('symptoms', []))}. {info['description']}",
                    "class_id": class_id,
                    "crop_stage": crop_stage,
                    "source": "Google Gemini AI"
                }
        
        # If no match, return Gemini's result directly
        return {
            "disease": result['disease'],
            "severity": result['severity'],
            "confidence": result['confidence'],
            "suggestions": result['suggestions'],
            "description": f"AI Analysis: {result['disease']}. Symptoms: {', '.join(result.get('symptoms', []))}",
            "class_id": result['disease'].replace(" ", "_").replace("/", "_"),
            "crop_stage": crop_stage,
            "source": "Google Gemini AI"
        }
    
    # Fallback to local analysis if Gemini fails
    return fallback_prediction(image_bytes, crop_stage)

def fallback_prediction(image_bytes, crop_stage):
    """Local fallback when AI is unavailable"""
    img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    import numpy as np
    arr = np.array(img)
    green = np.mean(arr[:,:,1])
    red = np.mean(arr[:,:,0])
    
    if green > red * 1.2:
        for class_id in DISEASE_DATABASE:
            if 'healthy' in class_id.lower():
                info = DISEASE_DATABASE[class_id]
                return {
                    "disease": info["display_name"],
                    "severity": info["severity"],
                    "confidence": 0.75,
                    "suggestions": info["suggestions"],
                    "description": info["description"],
                    "class_id": class_id,
                    "crop_stage": crop_stage,
                    "source": "fallback"
                }
    
    import random
    class_id = random.choice(list(DISEASE_DATABASE.keys()))
    info = DISEASE_DATABASE[class_id]
    return {
        "disease": info["display_name"],
        "severity": info["severity"],
        "confidence": 0.60,
        "suggestions": info["suggestions"],
        "description": info["description"],
        "class_id": class_id,
        "crop_stage": crop_stage,
        "source": "fallback"
    }
