import { Router } from "express";
import { getImagePredictionController } from "../controllers/predict.controllers";

const predictRouter = Router();

predictRouter.post("/predict", getImagePredictionController);

export default predictRouter;
