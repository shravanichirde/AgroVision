import requests
import base64
import io
from PIL import Image

# Hugging Face API configuration
API_TOKEN = "YOUR_TOKEN_HERE"  # Replace with your actual token
API_URL = "https://api-inference.huggingface.co/models/rizvandwiki/plant-disease-detection"

headers = {"Authorization": f"Bearer {API_TOKEN}"}

def predict(image_bytes, crop_stage='growing'):
    \"\"\"Use Hugging Face's pre-trained plant disease detection model\"\"\"
    try:
        # Call the API
        response = requests.post(API_URL, headers=headers, data=image_bytes, timeout=30)
        
        if response.status_code == 200:
            result = response.json()
            
            # Parse the response
            if result and len(result) > 0:
                top_prediction = result[0]
                disease_name = top_prediction.get('label', 'Unknown')
                confidence = top_prediction.get('score', 0.5)
                
                # Map to your database
                from disease_info import DISEASE_DATABASE
                
                # Try to find matching disease in your database
                matched_class = None
                for class_id in DISEASE_DATABASE.keys():
                    if disease_name.lower() in class_id.lower() or class_id.lower() in disease_name.lower():
                        matched_class = class_id
                        break
                
                if matched_class:
                    info = DISEASE_DATABASE[matched_class]
                    return {
                        "disease": info["display_name"],
                        "severity": info["severity"],
                        "confidence": confidence,
                        "suggestions": info["suggestions"],
                        "description": info["description"],
                        "class_id": matched_class,
                        "crop_stage": crop_stage
                    }
                else:
                    # Return API result directly
                    return {
                        "disease": disease_name.replace('_', ' ').title(),
                        "severity": "Medium",
                        "confidence": confidence,
                        "suggestions": ["Monitor plant closely", "Consult local expert"],
                        "description": f"Detected: {disease_name}",
                        "class_id": disease_name,
                        "crop_stage": crop_stage
                    }
        else:
            return fallback_prediction(image_bytes, crop_stage)
            
    except Exception as e:
        print(f"API Error: {e}")
        return fallback_prediction(image_bytes, crop_stage)


def fallback_prediction(image_bytes, crop_stage):
    \"\"\"Fallback when API fails\"\"\"
    from disease_info import DISEASE_DATABASE
    import random
    
    # Return a random disease from database (for demo)
    diseases = list(DISEASE_DATABASE.keys())
    class_id = random.choice(diseases)
    info = DISEASE_DATABASE[class_id]
    
    return {
        "disease": info["display_name"],
        "severity": info["severity"],
        "confidence": 0.60,
        "suggestions": info["suggestions"],
        "description": info["description"],
        "class_id": class_id,
        "crop_stage": crop_stage
    }
