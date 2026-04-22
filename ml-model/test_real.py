import sys
import os
import io
import numpy as np
from PIL import Image

# Add current dir to path
sys.path.append(os.getcwd())

try:
    from model import predict
    print("Successfully imported predict")
    
    # Path to one of the uploaded images
    image_path = os.path.join("..", "backend", "uploads", "1776794004083-532108840.jpg")
    
    if not os.path.exists(image_path):
        print(f"Image not found at {image_path}")
        sys.exit(1)
        
    with open(image_path, "rb") as f:
        image_bytes = f.read()
    
    print(f"Running prediction on actual image {image_path}...")
    result = predict(image_bytes, "growing")
    print("Prediction successful!")
    print(f"Result: {result}")
    
except Exception as e:
    print(f"Error during test: {e}")
    import traceback
    traceback.print_exc()
