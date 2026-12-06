import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useTransform,
  useMotionValue,
  useVelocity,
} from "framer-motion";
import { SERVICES } from "../../utils/data";
import Card from "./Card";
import ExpandedCard from "./ExpandedCard/ExpandedCard";
import ProgressBar from "./ProgressBar";

/**
 * SharedLayoutPreview
 * - Renders only the preview card that lives inside the draggable track.
 * - Calls onOpen(id) when the inner button is pressed.
 * - Important: this component does NOT render the expanded overlay.
 */
function SharedLayoutPreview({ id, layoutId, onOpen, children }) {
  return (
    <motion.div layoutId={layoutId} className="flex-shrink-0 max-sm:w-full">
      {typeof children === "function"
        ? children({ open: () => onOpen(id) })
        : children}
    </motion.div>
  );
}

/**
 * CarouselWithSharedOverlay
 * - Renders a draggable horizontal track with preview cards (SharedLayoutPreview).
 * - Renders the expanded overlay OUTSIDE the draggable track (as a sibling in the same component)
 * - Uses LayoutGroup around both the track and the overlay so Framer Motion can animate between
 *   the preview (inside track) and the overlay (fixed in viewport) using the same layoutId.
 */
export default function CarouselSharedOverlay() {
  const [activeId, setActiveId] = useState(null);
  const [isPhone, setIsPhone] = useState(true);
  const containerRef = useRef(null); // visible viewport for carousel
  const trackRef = useRef(null); // draggable track
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });
  const x = useMotionValue(0); // for tracking the progress of the draggable carousel

  // compute drag constraints dynamically so the carousel is usable on any screen
  useEffect(() => {
    function update() {
      const phoneLayout = window.innerWidth < 640;
      setIsPhone(phoneLayout);

      if (phoneLayout) {
        x.set(0);
        setConstraints({ left: 0, right: 0 });
        return;
      }

      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;
      const max = Math.max(track.scrollWidth - container.offsetWidth, 0);
      setConstraints({ left: -max - container.offsetWidth / 6, right: 0 });
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [x]);

  // close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setActiveId(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <LayoutGroup>
      <div className="relative ">
        {/* DRAGGABLE CAROUSEL (preview cards live here) */}
        <motion.div
          ref={containerRef}
          style={
            isPhone ? { maskImage: "none", WebkitMaskImage: "none" } : undefined
          }
          className="w-full overflow-hidden pl-2 sm:pl-4 lg:pl-10 xl:pl-16 2xl:pl-24 fade-horizontal max-sm:overflow-visible max-sm:px-4"
        >
          <motion.div
            ref={trackRef}
            className="flex w-full flex-row gap-3 cursor-grab active:cursor-grabbing sm:gap-4 md:gap-5 xl:gap-8 max-sm:flex-col max-sm:gap-4 max-sm:cursor-default max-sm:active:cursor-default"
            drag={isPhone ? false : "x"}
            style={{ x }}
            dragConstraints={constraints}
            dragTransition={{ bounceDamping: 60, bounceStiffness: 300 }}
          >
            {SERVICES.map((card) => (
              <SharedLayoutPreview
                key={card.id}
                id={card.id}
                layoutId={`card-${card.id}`}
                onOpen={setActiveId}
              >
                {({ open }) => (
                  <Card
                    item={card}
                    onClick={() => open()}
                    carouselX={x}
                    carouselViewport={containerRef}
                  />
                )}
              </SharedLayoutPreview>
            ))}
          </motion.div>
        </motion.div>

        {/* EXPANDED OVERLAY: rendered outside of the draggable track but inside the same LayoutGroup */}
        <AnimatePresence>
          {activeId && (
            <motion.div
              key="overlay"
              className="fixed inset-0 z-[99999] flex items-center justify-center max-2xl:items-start max-2xl:pt-8 max-md:pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* backdrop */}
              <motion.div
                className="absolute inset-0 bg-black/40 z-[99999] backdrop-blur-[6px]"
                onClick={() => setActiveId(null)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.1, duration: 0.7 }}
              />

              {/* expanded content uses the same layoutId as the preview */}
              <motion.div
                layoutId={`card-${activeId}`}
                className="relative z-[9999999]"
              >
                {/* Expanded card content */}
                {(() => {
                  const card = SERVICES.find((c) => c.id === activeId);
                  return (
                    <ExpandedCard
                      item={card}
                      onClick={() => setActiveId(null)}
                    />
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* <ProgressBar progress={x} limit={constraints.left} /> */}
      </div>
    </LayoutGroup>
  );
}
