import { useEffect, useState } from "react";

const BACKEND_URL = "http://localhost:8080";

type ApiResponse = {
  message?: unknown;
  prediction?: unknown;
  error?: string;
  detail?: string;
};

function FlowSteps() {
  const steps = ["Image", "Express backend", "Model service", "Prediction"];

  return (
    <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
      {steps.map((step, index) => (
        <div className="flex items-center gap-2" key={step}>
          <span className="font-medium text-slate-700">{step}</span>
          {index < steps.length - 1 && (
            <span aria-hidden="true" className="text-violet-400">
              →
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

type ImagePanelProps = {
  file: File | null;
  previewUrl: string | null;
  isDragging: boolean;
  isLoading: boolean;
  onFileSelected: (file: File | null) => void;
  onDragChange: (dragging: boolean) => void;
};

function ImagePanel({
  file,
  previewUrl,
  isDragging,
  isLoading,
  onFileSelected,
  onDragChange,
}: ImagePanelProps) {
  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    onDragChange(false);
    onFileSelected(event.dataTransfer.files[0] ?? null);
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">Your image</h2>
      <p className="mb-4 mt-1 text-sm text-slate-500">
        Choose a clear face photo to analyze.
      </p>

      <div
        onDragEnter={(event) => {
          event.preventDefault();
          onDragChange(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => onDragChange(false)}
        onDrop={handleDrop}
        className={`relative flex min-h-60 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition ${
          isDragging
            ? "border-violet-500 bg-violet-50"
            : "border-slate-200 bg-slate-50"
        }`}
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Selected face"
            className="h-60 w-full object-contain"
          />
        ) : (
          <div className="px-6 py-10 text-center">
            <div className="mb-3 text-4xl" aria-hidden="true">
              🖼️
            </div>
            <p className="font-medium text-slate-700">
              Drop your image here
            </p>
            <p className="mt-1 text-sm text-slate-500">
              or choose a file from your device
            </p>
          </div>
        )}

        <input
          id="image-upload"
          className="sr-only"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => {
            onFileSelected(event.target.files?.[0] ?? null);
            // Allows selecting the same file again after removing it.
            event.currentTarget.value = "";
          }}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 truncate text-sm text-slate-500">
          {file ? `${file.name} · ${(file.size / 1024).toFixed(0)} KB` : "JPG, PNG, or WebP"}
        </p>

        <label
          htmlFor="image-upload"
          className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          {file ? "Choose another" : "Choose image"}
        </label>
      </div>

      {file && (
        <button
          type="submit"
          form="prediction-form"
          disabled={isLoading}
          className="mt-4 w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Analyzing image…" : "Analyze image"}
        </button>
      )}
    </section>
  );
}

type ResultPanelProps = {
  prediction: string | null;
  isLoading: boolean;
};

function ResultPanel({ prediction, isLoading }: ResultPanelProps) {
  return (
    <section
      aria-live="polite"
      className="flex min-h-[350px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Prediction</h2>
          <p className="mt-1 text-sm text-slate-500">Top emotion detected</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            prediction
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {isLoading ? "Processing" : prediction ? "Complete" : "Waiting"}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
        <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-violet-50 text-3xl">
          {prediction ? "😊" : "✨"}
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Detected emotion
        </p>

        <p className="mt-2 text-4xl font-semibold capitalize tracking-tight text-slate-900">
          {isLoading ? "Analyzing…" : prediction ?? "Your result will appear here"}
        </p>

        <p className="mt-2 max-w-xs text-sm text-slate-500">
          {prediction
            ? "Returned by your emotion recognition model."
            : "Upload an image and select Analyze image to get a prediction."}
        </p>
      </div>

      <div className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span>Hybrid classifier</span>
        <span className="font-medium text-slate-700">
          EfficientNet-B1 + GCViT-XXTiny
        </span>
      </div>
    </section>
  );
}

export default function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  function handleFileSelected(file: File | null) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }

    setSelectedFile(file);
    setPrediction(null);
    setError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedFile) {
      setError("Choose an image first.");
      return;
    }

    const formData = new FormData();

    // This name must match req.files.image in your Express backend.
    formData.append("image", selectedFile);

    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await fetch(`${BACKEND_URL}/predict`, {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => ({}))) as ApiResponse;

      if (!response.ok) {
        throw new Error(data.detail ?? data.error ?? "Prediction request failed.");
      }

      const result = data.prediction ?? data.message;

      if (typeof result !== "string") {
        throw new Error("The backend response did not include a prediction.");
      }

      setPrediction(result);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not connect to the backend.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-xl">
              😊
            </span>
            <span className="font-semibold tracking-tight">
              Emotion Recognition
            </span>
          </div>
          <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-500">
            PROJECT DEMO
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
        <div className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-violet-600">
          FER 2013 · 7 emotions
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Facial emotion recognition
        </h1>
        <p className="mb-6 mt-3 max-w-2xl text-slate-600">
          Upload a face image and see the model’s top emotion prediction.
        </p>

        <FlowSteps />

        <form id="prediction-form" onSubmit={handleSubmit}>
          <div className="grid gap-5 lg:grid-cols-2">
            <ImagePanel
              file={selectedFile}
              previewUrl={previewUrl}
              isDragging={isDragging}
              isLoading={isLoading}
              onFileSelected={handleFileSelected}
              onDragChange={setIsDragging}
            />
            <ResultPanel prediction={prediction} isLoading={isLoading} />
          </div>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <footer className="mt-7 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
          <span>Image → Express backend → FastAPI model service</span>
          <span>EfficientNet-B1 + GCViT-XXTiny</span>
        </footer>
      </main>
    </div>
  );
}