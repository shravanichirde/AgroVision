import requests
import os

# Check health
try:
    print("Checking /health...")
    r = requests.get("http://localhost:8000/health")
    print(f"Health Response: {r.json()}")
except Exception as e:
    print(f"Health check failed: {e}")

# Check fallback prediction
try:
    print("\nChecking /predict (Fallback)...")
    uploads_dir = os.path.join("..", "backend", "uploads")
    # Find any image in uploads
    images = [f for f in os.listdir(uploads_dir) if f.endswith(".jpg")]
    if not images:
        print("No test images found in backend/uploads")
    else:
        img_path = os.path.join(uploads_dir, images[0])
        with open(img_path, "rb") as f:
            files = {'file': f}
            data = {'growth_stage': 'growing'}
            r = requests.post("http://localhost:8000/predict", files=files, data=data)
            print(f"Predict Response Status: {r.status_code}")
            print(f"Predict Result: {r.json()}")
except Exception as e:
    print(f"Predict check failed: {e}")
