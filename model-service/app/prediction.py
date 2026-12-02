import torch
import torch.nn as nn
from PIL import Image
from app.constants import CLASS_LABELS
from app.preprocessing import transform
from typing import List

def inference(model: nn.Module,
                      img: Image,
                      class_labels: List[str]=CLASS_LABELS):

  #### TRANSFORM iMAGE 
  transformed_img = transform(img)

  #### MODEL INFERENCE 
  model.eval()
  with torch.inference_mode():
    predictions_probabilities = model(transformed_img.unsqueeze(dim=0))
    prediction_labels = torch.softmax(predictions_probabilities, dim=1)
    prediction = torch.argmax(prediction_labels, dim=1)

  #### RETURN OUTPUT
  return class_labels[prediction] 
