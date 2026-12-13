"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const AnimatedWord = ({
  children,
  index,
  wordCount,
  opacityProgress,
  blurProgress,
  startOpacity,
  blurAmount,
  blur,
}) => {
  const wordRange = [index / wordCount, (index + 1) / wordCount];
  const opacity = useTransform(opacityProgress, wordRange, [startOpacity, 1]);

  if (!blur) {
    return <motion.span style={{ opacity }}>{children}</motion.span>;
  }

  return (
    <BlurredWord
      opacity={opacity}
      wordRange={wordRange}
      blurProgress={blurProgress}
      blurAmount={blurAmount}
    >
      {children}
    </BlurredWord>
  );
};

const BlurredWord = ({
  children,
  opacity,
  wordRange,
  blurProgress,
  blurAmount,
}) => {
  const filter = useTransform(blurProgress, wordRange, [
    `blur(${blurAmount}px)`,
    "blur(0px)",
  ]);

  return <motion.span style={{ opacity, filter }}>{children}</motion.span>;
};

const WordOpacityAnimation = ({
  text,
  startThreshold = 0.15,
  completeThreshold = 0.85,
  startOpacity = 0.2,
  blur = true,
  blurAmount = 6,
  blurStartThreshold = startThreshold,
  blurCompleteThreshold = completeThreshold,
  targetRef,
  className = "",
  ...props
}) => {
  const hasValidRange = (start, end) =>
    Number.isFinite(start) &&
    Number.isFinite(end) &&
    start >= 0 &&
    end <= 1 &&
    start < end;

  if (
    !hasValidRange(startThreshold, completeThreshold) ||
    (blur && !hasValidRange(blurStartThreshold, blurCompleteThreshold))
  ) {
    throw new RangeError(
      "Opacity and blur thresholds must be ordered values between 0 and 1.",
    );
  }

  if (!Number.isFinite(startOpacity) || startOpacity < 0 || startOpacity > 1) {
    throw new RangeError("startOpacity must be a value between 0 and 1.");
  }

  if (blur && (!Number.isFinite(blurAmount) || blurAmount < 0)) {
    throw new RangeError("blurAmount must be a non-negative number.");
  }

  const ref = useRef(null);
  const tokens = text.split(/(\s+)/);
  const wordCount = tokens.filter((token) => !/^\s*$/.test(token)).length;
  const { scrollYProgress } = useScroll({
    target: targetRef ?? ref,
    offset: targetRef
      ? ["start end", "end end"]
      : ["start end", "end start"],
    layoutEffect: false,
  });
  const opacityProgress = useTransform(
    scrollYProgress,
    [startThreshold, completeThreshold],
    [0, 1],
  );
  const blurProgress = useTransform(
    scrollYProgress,
    [blurStartThreshold, blurCompleteThreshold],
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
            opacityProgress={opacityProgress}
            blurProgress={blurProgress}
            startOpacity={startOpacity}
            blurAmount={blurAmount}
            blur={blur}
          >
            {token}
          </AnimatedWord>
        );
      })}
    </div>
  );
};

export default WordOpacityAnimation;
