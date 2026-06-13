# AI-Enhanced Admission Management System

Full-stack admission management application for student applications, admission officer review, Logistic Regression eligibility prediction, and AI-assisted evaluation reports.

## Project Structure

```text
AI-admission-management-system-main/
  Backend/   Flask APIs, SQLite database, ML and GenAI integration
  Frontend/  React + Vite + Tailwind admission dashboards
  ML/        Dataset, notebook, training script, saved model, metrics
```

## Features

- Student registration and login
- Admin/admission officer login
- Admission application form submission
- Academic document filename tracking
- Course selection and application status tracking
- Logistic Regression eligibility prediction
- Probability score display for transparency
- Generative AI admission evaluation report generation
- Admin approval/rejection workflow
- Reports and analytics dashboard

## Technology Stack

- Frontend: React, Vite, Tailwind CSS, Lucide icons
- Backend: Flask, Flask-CORS, SQLite
- Machine Learning: Scikit-learn Logistic Regression
- Dataset/Notebook: pandas, NumPy, Jupyter notebook
- Generative AI: Gemini API when `GEMINI_API_KEY` is configured; local dynamic report fallback otherwise

## Setup

### Backend

```bash
cd Backend
pip install -r requirements.txt
python app.py
```

The backend runs at `http://127.0.0.1:5000`.

Optional Gemini setup:

```bash
set GEMINI_API_KEY=your_api_key_here
python app.py
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs at the Vite URL shown in the terminal, usually `http://localhost:5173`.

## Demo Accounts

- Admin: `admin@university.edu`
- Admin password: `admin123`

Students can create accounts from the authentication page.

## ML Module

The ML module is in `ML/`.

- `train_model.py` generates the admission dataset, trains the model, evaluates it, and saves artifacts.
- `train_model.ipynb` contains the notebook workflow for preprocessing, training, evaluation, and export.
- `admission_dataset.csv` is the generated dataset.
- `logistic_model.pkl` is the saved model used by the backend.
- `model_metrics.json` stores accuracy, precision, recall, and classification report values.

Retrain the model:

```bash
python ML/train_model.py
```

## Backend API Summary

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/applications/submit`
- `GET /api/applications`
- `POST /api/applications/update-status`
- `GET /api/analytics/summary`

## Submission Checklist

- `Frontend/` contains the React application.
- `Backend/` contains Flask APIs and AI/ML integration.
- `ML/` contains dataset, notebook, training code, saved model, and metrics.
- `README.md` contains setup and run instructions.
- `Project_Documentation.docx` contains problem statement, approach, architecture, and tools used.
