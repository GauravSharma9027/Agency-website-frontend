// components/FlipCard.jsx
import React from "react";
import { twMerge } from "tailwind-merge";

const FlipCard = ({
  frontTitle,
  frontText,
  backText,
  lightGradient = " from-[#e0e4e5] via-[#f5f5f5] to-[#eaeaea]",
  darkGradient = "dark:from-[#080509] dark:via-[#1a171c] dark:to-[#080509]",
  className
}) => {
  return (
    <div className={twMerge(`group [perspective:1000px] w-full md:w-72 h-48 cursor-pointer`,className)}>
      {/* Flip wrapper */}
      <div
        className="relative w-full h-full duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
      >
        {/* Front Side */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl text-center p-6 bg-gradient-to-br ${lightGradient} dark:${darkGradient} shadow-lg border border-gray-200 dark:border-gray-700 [backface-visibility:hidden]`}
        >
          <h3 className="text-4xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {frontTitle}
          </h3>
          <p className="text-gray-600 dark:text-gray-300">{frontText}</p>
        </div>

        {/* Back Side */}
        <div
          className={`absolute inset-0 flex items-center justify-center rounded-2xl text-center p-6 bg-gradient-to-br ${darkGradient} dark:${lightGradient} shadow-lg border border-gray-200 dark:border-gray-700 [transform:rotateY(180deg)] [backface-visibility:hidden]`}
        >
          <p className="text-lg text-gray-800 dark:text-gray-400 font-medium">
            {backText}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
