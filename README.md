# Fire & Smoke Detection

Détection d'incendie et de fumée à partir d'images utilisant le Deep Learning.

## Architecture

- **Backend** : API Flask avec TensorFlow/Keras pour l'inférence
- **Frontend** : Interface Next.js (React) avec TensorFlow.js
- **Modèles** : Réseaux de neurones entraînés sur des datasets d'incendies/fumée

## Installation

### Backend

```bash
cd backend
python -m venv env
.\env\Scripts\activate  # Windows
pip install -r requirements.txt
python app.py
```

### Frontend

```bash
cd ui
npm install
npm run dev
```

## Structure

```
├── backend/          # API Flask
├── ui/               # Application Next.js
├── models/           # Modèles entraînés (.keras)
├── dataset/          # Données d'entraînement
├── notebooks/        # Jupyter notebooks d'expérimentation
└── pics/             # Exemples d'images
```

## Technologies

- TensorFlow / Keras
- Flask
- Next.js
- TensorFlow.js
- Tailwind CSS
