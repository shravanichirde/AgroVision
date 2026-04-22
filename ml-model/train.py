#!/usr/bin/env python3
import os
import argparse
from pathlib import Path
from model import AgroVisionModel
from config import Config

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--epochs', type=int, default=30)
    parser.add_argument('--download', action='store_true', help='Download dataset')
    args = parser.parse_args()
    
    config = Config()
    
    # Create directories
    Path(config.DATA_DIR).mkdir(exist_ok=True)
    Path(config.MODEL_DIR).mkdir(exist_ok=True)
    
    if args.download:
        print("Downloading PlantVillage dataset...")
        import kagglehub
        path = kagglehub.dataset_download("emmarex/plantdisease")
        print(f"Downloaded to: {path}")
        print("Please organize data into: data/train/class_name/, data/val/class_name/")
        return
    
    train_dir = f"{config.DATA_DIR}/train"
    val_dir = f"{config.DATA_DIR}/val"
    
    if not os.path.exists(train_dir):
        print(f"ERROR: Training data not found at {train_dir}")
        print(f"Please organize your data in {train_dir}/<class_name>/ structure.")
        return
    
    # Count classes
    num_classes = len([d for d in Path(train_dir).iterdir() if d.is_dir()])
    if num_classes == 0:
        print(f"ERROR: No class directories found in {train_dir}")
        return
    print(f"Found {num_classes} disease classes")
    
    # Build and train
    model = AgroVisionModel()
    model.num_classes = num_classes
    model.build_model(use_pretrained=True)
    
    print("Starting training...")
    history = model.train(train_dir, val_dir, epochs=args.epochs)
    
    # Save
    model.save_model()
    print(f"SUCCESS: Model saved to {config.MODEL_DIR}/{config.MODEL_NAME}")
    print(f"Final accuracy: {history.history['accuracy'][-1]:.4f}")

if __name__ == "__main__":
    main()
