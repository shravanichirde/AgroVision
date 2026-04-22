import requests
from PIL import Image

print("Testing AgroVision API...")
print("-" * 40)

# Create a test image
img = Image.new('RGB', (224, 224), color=(100, 200, 80))
img.save('test_image.jpg')
print("✓ Test image created")

# Test health endpoint
try:
    health = requests.get('http://localhost:8000/health')
    print(f"✓ Health check: {health.status_code}")
except:
    print("✗ Server not running! Make sure run_server.py is running")
    exit()

# Test prediction
with open('test_image.jpg', 'rb') as f:
    response = requests.post(
        'http://localhost:8000/predict',
        files={'file': f},
        data={'growth_stage': 'growing'}
    )

if response.status_code == 200:
    result = response.json()
    print(f"\n✓ Prediction successful!")
    print(f"  Disease: {result.get('disease')}")
    print(f"  Confidence: {result.get('confidence')}")
    print(f"  Severity: {result.get('severity')}")
else:
    print(f"✗ Error: {response.status_code}")

print("-" * 40)
