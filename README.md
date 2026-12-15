# 🐾 AI-Powered Animal Footprint Direction Detection

An AI-powered full-stack application that classifies animal footprint images into four directional categories — **North, South, East, and West** — using a YOLOv8 image classification model.

The project combines a Python-based machine learning backend with a React frontend to provide image-based predictions and model performance insights.

## 🚀 Project Overview

This project aims to identify the direction represented by an animal footprint image using deep learning.

Users can upload footprint images, receive predicted directions with confidence scores, and view model evaluation metrics through a web interface.

## ✨ Key Features

- **Footprint Classification:** Classifies footprint images into North, South, East, and West.
- **YOLOv8 Model:** Uses YOLOv8n-cls for image classification.
- **Image Upload:** Provides an interface to upload footprint images.
- **Prediction Confidence:** Displays prediction results with confidence scores.
- **Model Evaluation:** Displays model metrics and confusion matrix.
- **Prediction History:** Provides access to recent prediction records.
- **REST API:** Uses FastAPI to connect the frontend and machine learning model.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | YOLOv8, PyTorch |
| Backend | FastAPI |
| Frontend | React.js |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Image Processing | OpenCV, Pillow |
| Data Processing | NumPy, Pandas |
| Visualization | Matplotlib, Seaborn |

## 📂 Project Structure

```text
AI-Powered-Footprint-Direction-Detection/
│
├── api.py
├── train_yolov8.py
├── infer.py
├── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       └── pages/
│           ├── Home.jsx
│           └── Metrics.jsx
│
├── runs/
│   └── classify/
│       └── train/
│           └── weights/
│               └── best.pt
│
├── static/
│   ├── confusion_matrix.png
│   └── overlays/
│
├── QUICKSTART.md
├── DETAILED_DOCUMENTATION.md
├── TRAINING_README.md
├── DISTRIBUTION_GUIDE.md
├── README_DISTRIBUTION.md
├── start_backend.bat
└── start_backend.sh
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd YOUR_REPOSITORY_NAME
```

Replace the URL and repository name with your actual GitHub repository details.

### 2. Install Python Dependencies

```bash
pip install -r requirements.txt
```

### 3. Start the Backend

```bash
python api.py
```

The backend API runs at:

```text
http://127.0.0.1:8001
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal (normally `http://localhost:5173`).

## 🧠 Model Information

- **Model Architecture:** YOLOv8n-cls
- **Model Type:** Image Classification
- **Input Image Size:** 224 × 224
- **Classification Categories:**
  - North
  - South
  - East
  - West
- **Trained Model File:** `runs/classify/train/weights/best.pt`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/predict` | Upload an image and receive a prediction |
| GET | `/metrics` | Retrieve model evaluation metrics |
| GET | `/predictions` | Retrieve recent prediction history |
| GET | `/static/*` | Access static result files |

API documentation is available at:

```text
http://127.0.0.1:8001/docs
```

## 📊 Model Evaluation

The project includes a confusion matrix visualization to help understand the model's classification performance.

Available file:

`static/confusion_matrix.png`

## 📚 Additional Documentation

For more technical information, refer to:

- `DETAILED_DOCUMENTATION.md` – Detailed project documentation.
- `QUICKSTART.md` – Quick setup instructions.
- `TRAINING_README.md` – Model training information.
- `DISTRIBUTION_GUIDE.md` – Project distribution guide.

## 🔮 Future Improvements

- Improve classification performance with additional training data.
- Expand the number of footprint classification categories.
- Improve the user interface and prediction visualization.
- Explore real-time footprint image classification.

## 👩‍💻 Project Information

**Project Name:** AI-Powered Animal Footprint Direction Detection

**Domain:** Artificial Intelligence and Machine Learning

**Primary Language:** Python

**Model:** YOLOv8

---

⭐ If you find this project interesting, feel free to explore the repository and its documentation.

**Thank you for visiting my project!**


