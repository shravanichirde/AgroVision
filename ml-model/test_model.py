import requests
from PIL import Image
import io

print("Testing AgroVision ML Model...")
print("-" * 40)

# Create test image
img = Image.new('RGB', (224, 224), color=(100, 200, 80))
buffer = io.BytesIO()
img.save(buffer, format='JPEG')
image_bytes = buffer.getvalue()

# Import and test predict
from model import predict
result = predict(image_bytes, 'growing')

print(f"Disease: {result.get('disease')}")
print(f"Confidence: {result.get('confidence')}")
print(f"Severity: {result.get('severity')}")
print("-" * 40)

if result.get('disease') == 'Healthy':
    print("✅ Model is working!")
else:
    print("⚠️ Model returned:", result)
