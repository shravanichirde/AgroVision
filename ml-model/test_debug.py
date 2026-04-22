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
    
    # Create a dummy image (100x100 green square)
    img = Image.new('RGB', (100, 100), color = (0, 255, 0))
    buffer = io.BytesIO()
    img.save(buffer, format="JPEG")
    image_bytes = buffer.getvalue()
    
    print("Running prediction on dummy image...")
    result = predict(image_bytes, "growing")
    print("Prediction successful!")
    print(f"Result disease: {result['disease']}")
    print(f"Result confidence: {result['confidence']}")
    
except Exception as e:
    print(f"Error during test: {e}")
    import traceback
    traceback.print_exc()
