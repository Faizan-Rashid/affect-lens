import { useState } from "react";
import { classToEmoji } from "../constants/imageClasses";

export const ImagePredictionCard = ({ predictionResult }) => {
  const [predictionCompleted, setPredictionCompleted] =
    useState<Boolean>(false);

  return (
    <div className="flex-1/2 bg-white rounded-2xl flex flex-col gap-3 border border-gray-200 justify-between p-5">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-lg font-semibold">Prediction</h4>
          <p className="first-letter:capitalize text-mauve-500">
            Top emotion detected
          </p>
        </div>

        <div
          className={`border text-sm px-3 py-1 rounded-2xl ${predictionCompleted ? "border-green-600 text-green-700" : "border-blue-600 text-blue-700"}`}
        >
          Complete
        </div>
      </div>

      <div className="bg-purple-100 rounded-xl self-center flex items-center justify-center text-5xl w-20 h-20">
        {classToEmoji[predictionResult]}
      </div>
      <p className="uppercase font-light self-center">detected emotion</p>
      <p className="capitalize font-bold text-xl self-center">
        {predictionResult}
      </p>

      <div className="flex flex-col gap-4">
        <hr className="text-mauve-500" />
        <p className="text-sm text-mauve-500">
          powered by - efficient_gcvit model
        </p>
      </div>
    </div>
  );
};
