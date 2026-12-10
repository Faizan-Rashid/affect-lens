import { useState } from "react";

const imageTypes = ["image/png", "image/jpeg", "image/webp"];

export const UploadImageCard = ({ setPredictionResult }) => {
  const [selectedFile, setSelectedFile] = useState<Blob | null>(null);
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  const [uploading, setUploading] = useState<Boolean>(false);

  const handleUploadImageFormSubmussion = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      setUploading(true);
      await fetch(`${import.meta.env.VITE_REACT_APP_ORIGIN}/predict`, {
        method: "POST",
        body: formData,
      })
        .then((response) => response.json())
        .then((answer) => {
          console.log(answer);
          setPredictionResult(answer.message);
        });
    } catch (error) {
      console.error(error);
      setUploading(false);
      alert(error);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files[0];

      if (!file) throw new Error("no Image uploaded");

      // Image type Validation
      if (!imageTypes.includes(file.type))
        throw new Error("Unsupported image type");

      // File size Validation
      if (file.size > 1 * 1000 * 1000) throw new Error("Max file size 1MB");

      setSelectedFile(file);
      setPreviewURL(URL.createObjectURL(file));
    } catch (error) {
      setPreviewURL(null);
      console.error(error);
      alert(error?.message);
    }
  };

  return (
    <div className="bg-white rounded-2xl flex flex-col gap-3 flex-1/2 border border-gray-200 p-5">
      <h4 className="text-lg font-semibold">your image</h4>
      <p className="first-letter:capitalize text-mauve-500">
        choose a clear face photo to analyze
      </p>

      <img
        src={previewURL ? previewURL : "profile-icon.png"}
        className="w-1/2 rounded-lg mx-auto"
        alt="placeholder-image"
      />

      <p className="text-sm text-mauve-500">
        JPEG or PNG - one image at a time
      </p>

      <form
        onSubmit={handleUploadImageFormSubmussion}
        className="flex flex-col gap-4 p-2"
      >
        <div className="self-end">
          <input
            type="file"
            accept={imageTypes.join(",")}
            onChange={handleFileChange}
            required
            id="image-picker"
            className="hidden"
            size={1}
          />
          <label
            htmlFor="image-picker"
            className="bg-violet-500 text-white p-2 rounded-lg cursor-pointer"
          >
            {selectedFile ? "change image" : "choose image"}
          </label>
        </div>

        {selectedFile && (
          <button
            type="submit"
            className="self-center bg-violet-500 w-fit text-white px-5 py-2 rounded-lg cursor-pointer capitalize"
          >
            analyze
          </button>
        )}
      </form>
    </div>
  );
};
