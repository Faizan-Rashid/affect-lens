import { readFile } from "node:fs/promises";
import express, { Request } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import formidable from "express-formidable";
import { File, Files } from "formidable";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(formidable());
app.use(
  cors({
    credentials: true,
  }),
);
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({
    message: "Hi",
  });
});

interface ImageUpload extends Request {
  files: {
    image: File & File[];
  };
}

type UploadedImage = {
  path: string;
  name?: string | null;
  type?: string | null;
  size: number;
};

type UploadedFields = Record<
  string,
  UploadedImage | UploadedImage[] | undefined
>;

app.post("/predict", async (req, res) => {
  try {
    const fields = req.files as unknown as UploadedFields | undefined;
    const uploaded = fields?.image;
    const imageFile = Array.isArray(uploaded) ? uploaded[0] : uploaded;

    if (!imageFile) return res.status(400).json({ error: "File not found" });

    // console.log(`file is: `, imageFile)
    const imageBytes = await readFile(imageFile.path);
    const formData = new FormData();

    formData.append(
      "file",
      new Blob([new Uint8Array(imageBytes)], {
        type: imageFile.type || "application/octet-stream",
      }),

      imageFile.name || "image",
    );

    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      body: formData,
    });
    
    const result = await response.json();
    
    console.log(`RESULT IS: `, result);
    return res.status(response.status).json(result);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ error: "Error while reading image file" });
  }
});

app.listen(8080, () => {
  console.log(`App listening on port 8080`);
});
