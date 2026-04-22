class Config:
    # Model parameters
    IMG_SIZE = (224, 224)
    BATCH_SIZE = 32
    EPOCHS = 30
    NUM_CLASSES = 38  # From disease_info.py
    
    # Growth stages
    GROWTH_STAGES = ['seedling', 'growing', 'harvesting']
    
    # Paths
    DATA_DIR = "data"
    MODEL_DIR = "models"
    MODEL_NAME = "agrovision_model.h5"
    CLASSES_FILE = "class_names.pkl"
    
    # Training parameters
    LEARNING_RATE = 0.001
    DROPOUT_RATE = 0.3
    
    # Stage-specific weights (diseases more common at certain stages)
    STAGE_WEIGHTS = {
        'seedling': {
            'damping_off': 1.5,
            'root_rot': 1.4,
            'healthy': 0.8
        },
        'growing': {
            'rust': 1.2,
            'blight': 1.3,
            'spot': 1.1
        },
        'harvesting': {
            'rot': 1.5,
            'mold': 1.3,
            'late_blight': 1.4
        }
    }
