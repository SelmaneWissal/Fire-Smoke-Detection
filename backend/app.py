from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image
import io

app = Flask(__name__)
CORS(app)

# Charger le modèle au démarrage
MODEL_PATH = "../models/best_modelV2.keras"
model = tf.keras.models.load_model(MODEL_PATH)

CLASS_NAMES = ['SMOKE','FIRE', 'NORMAL']
RISK_LEVELS = {'FIRE': 'high', 'SMOKE': 'medium', 'NORMAL': 'low'}

def preprocess_image(image_bytes):
    img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    img = img.resize((224, 224))
    img_array = np.array(img) / 255.0
    return np.expand_dims(img_array, axis=0)

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400
    
    file = request.files['image']
    image_bytes = file.read()
    
    # Prétraitement
    processed = preprocess_image(image_bytes)
    
    # Prédiction
    predictions = model.predict(processed, verbose=0)
    predicted_idx = int(np.argmax(predictions[0]))
    confidence = float(predictions[0][predicted_idx])
    
    class_name = CLASS_NAMES[predicted_idx]
    
    return jsonify({
        'class': class_name,
        'confidence': confidence,
        'riskLevel': RISK_LEVELS[class_name],
        'allProbabilities': {
            CLASS_NAMES[i]: float(predictions[0][i]) 
            for i in range(len(CLASS_NAMES))
        }
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)