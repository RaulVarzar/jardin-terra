"use client";

import { Children, cloneElement, isValidElement, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TitleRowReveal = ({
  as = "h3",
  children,
  className = "",
  targetRef,
  ...props
}) => {
  const ref = useRef(null);
  const MotionHeading = motion[as];
  const { scrollYProgress } = useScroll({
    target: targetRef ?? ref,
    offset: ["start end", "start start"],
    layoutEffect: false,
  });

  const rows = Children.map(children, (child) =>
    isValidElement(child)
      ? cloneElement(child, { progress: scrollYProgress })
      : child,
  );

  return (
    <MotionHeading ref={ref} className={className} {...props}>
      {rows}
    </MotionHeading>
  );
};

const TitleRow = ({
  children,
  progress,
  startThreshold = 0.55,
  endThreshold = 0.8,
  className = "",
}) => {
  if (
    !Number.isFinite(startThreshold) ||
    !Number.isFinite(endThreshold) ||
    startThreshold < 0 ||
    endThreshold > 1 ||
    startThreshold >= endThreshold
  ) {
    throw new RangeError(
      "startThreshold and endThreshold must be ordered values between 0 and 1.",
    );
  }

  const y = useTransform(
    progress,
    [startThreshold, endThreshold],
    ["110%", "0%"],
  );

  return (
    <span className={`inline-block overflow-hidden ${className}`}>
      <motion.span className="block" style={{ y }}>
        {children}
      </motion.span>
    </span>
  );
};

TitleRowReveal.Row = TitleRow;

export default TitleRowReveal;
