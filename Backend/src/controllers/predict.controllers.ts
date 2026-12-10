import { RequestHandler, Request, Response } from "express";
import { readFile } from "node:fs/promises";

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

export const getImagePredictionController: RequestHandler = async (
  req: Request,
  res: Response,
) => {
  try {
    const fields = req.files as unknown as UploadedFields | undefined;
    const uploaded = fields?.image;
    const imageFile = Array.isArray(uploaded) ? uploaded[0] : uploaded;

    if (!imageFile) return res.status(400).json({ error: "File not found" });

    const imageBytes = await readFile(imageFile.path);
    const formData = new FormData();

    formData.append(
      "file",
      new Blob([new Uint8Array(imageBytes)], {
        type: imageFile.type || "application/octet-stream",
      }),

      imageFile.name || "image",
    );

    const response = await fetch(`${process.env.FAST_API_APP_ORIGIN}/predict`, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    return res.status(response.status).json(result);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ error: "Error while reading image file" });
  }
};
