import cv2
import numpy as np
from PIL import Image
import random

class ImagePreprocessor:
    def __init__(self, target_size=(224, 224)):
        self.target_size = target_size
    
    def preprocess_for_inference(self, image_bytes):
        """Preprocess image for model prediction"""
        # Load image
        img = Image.open(image_bytes).convert('RGB')
        
        # Resize
        img = img.resize(self.target_size)
        
        # Convert to array and normalize
        img_array = np.array(img).astype(np.float32) / 255.0
        
        # Add batch dimension
        return np.expand_dims(img_array, axis=0)
    
    def augment_image(self, image, stage='growing'):
        """Apply stage-specific data augmentation"""
        # Implementation for training augmentation
        img = image.copy()
        
        # Random flip
        if random.random() > 0.5:
            img = cv2.flip(img, 1)
        
        # Random rotation
        if random.random() > 0.7:
            angle = random.uniform(-30, 30)
            h, w = img.shape[:2]
            M = cv2.getRotationMatrix2D((w/2, h/2), angle, 1)
            img = cv2.warpAffine(img, M, (w, h))
        
        # Stage-specific augmentations
        if stage == 'seedling':
            # Simulate younger plants
            img = cv2.resize(img, (112, 112))
            img = cv2.resize(img, self.target_size)
            img = cv2.convertScaleAbs(img, alpha=1.1, beta=10)
        elif stage == 'harvesting':
            # Simulate mature plants
            img = cv2.convertScaleAbs(img, alpha=0.9, beta=-10)
            img[:, :, 0] = np.clip(img[:, :, 0] * 0.9, 0, 255)
            img[:, :, 1] = np.clip(img[:, :, 1] * 1.05, 0, 255)
        
        return img
