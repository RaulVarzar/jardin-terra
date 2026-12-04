import { motion, useTransform, useMotionValue } from "framer-motion";
import { useRef, useLayoutEffect, useState } from "react";

const ProgressBar = ({ progress, limit }) => {
  const trackRef = useRef(null);
  const [trackWidth, setTrackWidth] = useState(0);

  // measure the slider width
  useLayoutEffect(() => {
    if (trackRef.current) {
      setTrackWidth(trackRef.current.offsetWidth);
    }
  }, []);

  const dotSize = 8; // w-4 = 16px
  const travelDistance = trackWidth - dotSize / 2;

  // map progress to pixels
  const x = useTransform(progress, [0, limit], [-12, travelDistance - 28]);

  return (
    <div
      ref={trackRef}
      className="w-80 lg:w-96 h-3 relative bg-base-content bg-opacity-15  mx-auto rounded-full mt-12 px-4"
    >
      {/* dot */}
      <motion.div
        style={{ x }}
        className="absolute top-0.5 w-3 h-2 rounded-full bg-base-content shadow"
      />
    </div>
  );
};

export default ProgressBar;
