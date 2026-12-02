from io import BytesIO
from fastapi import FastAPI, UploadFile, HTTPException
import torch
import timm
from torchvision import models
from pathlib import Path
from PIL import Image
from app.model import efficientnet_b1_gcvit_xxtiny_hybrid
from app.prediction import inference
from app.constants import device, CLASS_LABELS

app = FastAPI()

### Load gcvit_xxtiny component
gcvit_xxtiny = timm.create_model(model_name="gcvit_xxtiny",
                                num_classes=7,
                                pretrained=False).to(device)
### Load efficientnet_b1 component
efficientnet_b1 = models.efficientnet_b1().to(device)

model = efficientnet_b1_gcvit_xxtiny_hybrid(efficientnet_b1=efficientnet_b1,
                                            gcvit_xxtiny=gcvit_xxtiny,
                                            num_classes=len(CLASS_LABELS)).to(device)


WEIGHTS_PATH = Path(__file__).resolve().parents[1] / "weights"/ "hybrid_model.pth"
model.load_state_dict(
    state_dict=torch.load(f=WEIGHTS_PATH,
            map_location=device,
            weights_only=True)
)


@app.get("/")
async def home():
    return {"message": "FER App"}

@app.post("/predict")
async def predict(file: UploadFile):
    image_bytes = await file.read()
    image_stream = BytesIO(image_bytes)
    
    try:
        img = Image.open(image_stream)
    except:
        raise HTTPException(status_code=400, detail="Please upload a valid image")
    
    output = inference(model=model,
              img=img,
              class_labels=CLASS_LABELS)
    
    return {"message":output}
    
