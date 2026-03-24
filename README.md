# 🌿 AgroVision - Smart Crop Health & Disease Analysis

AI-powered full-stack web application that detects crop diseases from images and provides actionable treatment recommendations.

## ✨ Features

- **AI Disease Detection** — Identifies 38+ crop diseases across 14+ plant species
- **Severity Assessment** — Low / Medium / High severity levels with confidence scoring
- **Treatment Suggestions** — Actionable risk reduction and treatment methods
- **PDF Reports** — Downloadable analysis reports with image, prediction & treatments
- **Detection History** — Track all past analyses per user
- **User Auth** — Sign up, login, logout, forgot password, profile management
- **Responsive UI** — Modern glassmorphism dark theme with animations

## 🏗️ Architecture

```
AgroVision/
├── frontend/          # React + Vite + Tailwind CSS
├── backend/           # Node.js + Express + MongoDB
└── ml-model/          # Python FastAPI + TensorFlow (simulated)
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+
- **Python** 3.9+
- **MongoDB** (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
# Configure .env file (MONGO_URI, JWT_SECRET, ML_API_URL)
npm run dev
```

Server starts at `http://localhost:5000`

### 2. ML Model API Setup

```bash
cd ml-model
pip install -r requirements.txt
python main.py
```

API starts at `http://localhost:8000`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App opens at `http://localhost:5173`

## 📡 API Documentation

### Auth Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/forgot-password` | Send password reset email |

### User Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/profile` | Get user profile (auth required) |
| PUT | `/api/user/profile` | Update user profile (auth required) |

### Prediction Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/predict` | Upload image + crop stage for disease detection (auth required) |
| GET | `/api/history` | Get all predictions for user (auth required) |
| GET | `/api/history/:id` | Get single prediction (auth required) |
| DELETE | `/api/history/:id` | Delete prediction (auth required) |
| GET | `/api/report/:id` | Download PDF report (auth required) |

### ML API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/predict` | Send image for disease prediction |
| GET | `/health` | Health check |

### Request/Response Examples

**Signup:**
```json
POST /api/auth/signup
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
→ { "token": "jwt...", "user": { "id", "name", "email" } }
```

**Predict:**
```
POST /api/predict (multipart/form-data)
- image: <file>
- cropStage: "seed" | "growing" | "harvesting"

→ {
    "id", "diseaseName", "severity", "confidence",
    "suggestions": [...], "imagePath", "cropStage"
  }
```

## 🧠 ML Model

Currently uses a **simulated model** returning realistic predictions for 38 disease classes from the PlantVillage dataset. To use a real trained model:

1. Train a CNN (MobileNetV2/ResNet) on the PlantVillage dataset
2. Save the model as `model.h5` in `ml-model/`
3. Update `ml-model/model.py` to load and run inference with TensorFlow

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3, Chart.js |
| Backend | Node.js, Express 4, Mongoose 8, JWT |
| ML API | Python, FastAPI, TensorFlow (optional) |
| Database | MongoDB |
| PDF | PDFKit |

## 📄 License

MIT
