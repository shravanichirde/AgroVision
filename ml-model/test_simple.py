import requests
from PIL import Image

print("Testing AgroVision API...")
print("-" * 40)

# Create test image
img = Image.new('RGB', (224, 224), color=(100, 200, 80))
img.save('test.jpg')
print("✓ Test image created")

# Send request
with open('test.jpg', 'rb') as f:
    response = requests.post(
        'http://localhost:8000/predict',
        files={'file': ('test.jpg', f, 'image/jpeg')},
        data={'growth_stage': 'growing'}
    )

print(f"Status: {response.status_code}")

if response.status_code == 200:
    result = response.json()
    print("✓ Success!")
    print(f"  Disease: {result.get('disease')}")
    print(f"  Confidence: {result.get('confidence')}")
    print(f"  Severity: {result.get('severity')}")
else:
    print(f"Error: {response.text}")
