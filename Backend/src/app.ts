import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import formidable from "express-formidable";
import { configDotenv } from "dotenv";
import predictRouter from "./routes/predict.routes";

const app = express();

configDotenv();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(formidable());
app.use(
  cors({
    origin: process.env.FRONTEND_APP_ORIGIN,
    credentials: true,
  }),
);
app.use(cookieParser());

app.use(predictRouter);

app.get("/", (req, res) => {
  res.json({
    message: "Hi",
  });
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT} in ${process.env.NODE_ENV} mode`);
});
