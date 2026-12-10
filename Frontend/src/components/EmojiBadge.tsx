import { useEffect, useState } from "react";
import { classToEmoji } from "../constants/imageClasses";

const emojis: string[] = Object.values(classToEmoji);

const EmojiBadge = () => {
  const [emojiIndex, setEmojiIndex] = useState<number>(
    Math.floor(Math.random() * emojis.length),
  );

  useEffect(() => {
    const intervalId: number = window.setInterval(() => {
      setEmojiIndex((currentIndex) => (currentIndex + 1) % emojis.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);
  return (
    <div className="bg-purple-200 flex justify-center items-center rounded-xl w-10 h-10 text-2xl">
      {emojis[emojiIndex]}
    </div>
  );
};
export default EmojiBadge;
