import sys
import os
import io
import json
import numpy as np
from PIL import Image

# Add current dir to path
sys.path.append(os.getcwd())

def check_no_numpy(obj):
    """Recursively check if any object in a dict/list is a numpy type."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            check_no_numpy(v)
    elif isinstance(obj, list):
        for item in obj:
            check_no_numpy(item)
    else:
        # Check if it's a numpy scalar type
        if hasattr(obj, '__module__') and 'numpy' in obj.__module__:
            raise TypeError(f"Found NumPy type {type(obj)} in object: {obj}")

try:
    from model import predict
    print("Successfully imported predict")
    
    # Create a dummy image
    img = Image.new('RGB', (100, 100), color = (0, 255, 0))
    buffer = io.BytesIO()
    img.save(buffer, format="JPEG")
    image_bytes = buffer.getvalue()
    
    print("Running prediction...")
    result = predict(image_bytes, "growing")
    print("Prediction complete.")
    
    print("Checking for NumPy types...")
    check_no_numpy(result)
    print("SUCCESS: No NumPy types found in result!")
    
    print("Attempting JSON serialization...")
    json_str = json.dumps(result)
    print("SUCCESS: Result is JSON serializable!")
    
    # Print types of numeric fields
    print("\nVerifying specific field types:")
    print(f"confidence: {type(result['confidence'])} - {result['confidence']}")
    print(f"green_ratio: {type(result['features']['green_ratio'])} - {result['features']['green_ratio']}")
    
except Exception as e:
    print(f"FAILED: Verification failed: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)

print("\nAll serialization tests passed!")
