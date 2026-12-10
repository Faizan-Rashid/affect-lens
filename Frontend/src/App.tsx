import { useState } from "react";
import Header from "./components/Header";
import { ImagePredictionCard } from "./components/ImagePredictionCard";
import { UploadImageCard } from "./components/UploadImageCard";

const App = () => {
  let [predictionResult, setPredictionResult] = useState<string>("prediction result");
  return (
    <div className="p-4 flex items-center justify-center">
      <div className="container flex flex-col gap-4 bg-mist-100 rounded-3xl p-2">
        <Header />
        <section className="flex gap-4">
          {/* UPLOAD IMAGE */}
          <UploadImageCard setPredictionResult={setPredictionResult} />
          {/* MODEL ANSWER */}
          <ImagePredictionCard predictionResult={predictionResult} />
        </section>
      </div>
    </div>
  );
};
export default App;
