"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const AnimatedWord = ({ children, index, wordCount, progress, startOpacity }) => {
  const opacity = useTransform(
    progress,
    [index / wordCount, (index + 1) / wordCount],
    [startOpacity, 1],
  );

  return <motion.span style={{ opacity }}>{children}</motion.span>;
};

const WordOpacityAnimation = ({
  text,
  startThreshold = 0.15,
  completeThreshold = 0.85,
  startOpacity = 0.2,
  className = "",
  ...props
}) => {
  if (
    !Number.isFinite(startThreshold) ||
    !Number.isFinite(completeThreshold) ||
    startThreshold < 0 ||
    completeThreshold > 1 ||
    startThreshold >= completeThreshold
  ) {
    throw new RangeError(
      "startThreshold and completeThreshold must be ordered values between 0 and 1.",
    );
  }

  if (!Number.isFinite(startOpacity) || startOpacity < 0 || startOpacity > 1) {
    throw new RangeError("startOpacity must be a value between 0 and 1.");
  }

  const ref = useRef(null);
  const tokens = text.split(/(\s+)/);
  const wordCount = tokens.filter((token) => !/^\s*$/.test(token)).length;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const progress = useTransform(
    scrollYProgress,
    [startThreshold, completeThreshold],
    [0, 1],
  );

  let wordIndex = 0;

  return (
    <div ref={ref} className={className} {...props}>
      {tokens.map((token, index) => {
        if (token.length === 0) {
          return null;
        }

        if (/^\s+$/.test(token)) {
          return token;
        }

        const currentWordIndex = wordIndex++;

        return (
          <AnimatedWord
            key={index}
            index={currentWordIndex}
            wordCount={wordCount}
            progress={progress}
            startOpacity={startOpacity}
          >
            {token}
          </AnimatedWord>
        );
      })}
    </div>
  );
};

export default WordOpacityAnimation;
