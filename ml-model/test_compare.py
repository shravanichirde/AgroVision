import sys
import os
import io
import numpy as np
from PIL import Image

# Add current dir to path
sys.path.append(os.getcwd())

try:
    from model import predict
    
    uploads_dir = os.path.join("..", "backend", "uploads")
    files = [f for f in os.listdir(uploads_dir) if f.endswith(".jpg")]
    
    for f_name in files:
        img_path = os.path.join(uploads_dir, f_name)
        with open(img_path, "rb") as f:
            image_bytes = f.read()
        
        result = predict(image_bytes, "growing")
        print(f"File: {f_name}")
        print(f"  Result: {result['disease']} ({result['confidence']})")
        print(f"  Features: {result['features']}")
        print("-" * 30)
    
except Exception as e:
    print(f"Error during test: {e}")
    import traceback
    traceback.print_exc()
