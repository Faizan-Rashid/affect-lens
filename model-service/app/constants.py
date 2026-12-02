import torch

device = "cuda" if torch.cuda.is_available() else "cpu"

CLASS_LABELS = ['angry', 'disgust', 'fear', 'happy', 'neutral', 'sad', 'surprise']