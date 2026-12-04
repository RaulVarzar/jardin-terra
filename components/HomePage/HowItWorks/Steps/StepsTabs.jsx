"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { STEPS } from "../../../utils/data";

const StepsTabs = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleTabKeyDown = (event, index) => {
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % STEPS.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + STEPS.length) % STEPS.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = STEPS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveStep(nextIndex);
    document.getElementById(`how-it-works-tab-${nextIndex}`)?.focus();
  };

  const step = STEPS[activeStep];
  const stepNumber = String(activeStep + 1).padStart(2, "0");

  return (
    <section className="mx-auto w-full content-center min-h-dvh max-w-[2560px] px-4 pb-[12vh] md:px-12 xl:px-36 2xl:px-48 3xl:px-60">
      <div
        id="how-it-works-panel"
        role="tabpanel"
        aria-labelledby={`how-it-works-tab-${activeStep}`}
        tabIndex={0}
        className="grid items-center justify-center -red-600 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-4 xl:gap-6"
      >
        <div className="relative aspect-[4/3] max-h-[70vh] sm:max-2xl:aspect-[4/5] 2xl:aspect-square overflow-hidden rounded-2xl bg-base-200 shadow-xl ">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.image}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={`/images/how-it-works/${step.image}`}
                alt={step.title}
                fill
                // sizes="(min-width: 1024px) 60vw, 80vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex min-h-64 flex-col justify-center py-2 lg:py-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-neutral-content/55">
                Etapa {stepNumber} / {String(STEPS.length).padStart(2, "0")}
              </p>
              <h2 className="mb-4 text-4xl font-black big-shoulders tracking-wider uppercase leading-none  text-neutral-content sm:text-6xl lg:text-7xl 2xl:text-8xl">
                {step.title}
              </h2>
              <div className="space-y-4 text-sm font-light leading-snug tracking-wide text-neutral-content/75 sm:text-base lg:text-sm 3xl:text-xl">
                {step.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Etapele procesului de lucru"
        className="mt-8 flex w-full gap-6 overflow-x-auto border-t border-neutral-content/15 pt-4 sm:mt-10 md:gap-8 xl:gap-12"
      >
        {STEPS.map((item, index) => {
          const isActive = activeStep === index;
          const number = String(index + 1).padStart(2, "0");

          return (
            <button
              key={item.title}
              id={`how-it-works-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="how-it-works-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveStep(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap py-3 text-left text-xs font-semibold uppercase tracking-wider transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-neutral-content after:transition-transform after:duration-300 sm:text-sm ${
                isActive
                  ? "text-neutral-content after:scale-x-100"
                  : "text-neutral-content/45 after:scale-x-0 hover:text-neutral-content/75"
              }`}
            >
              <span className="text-[0.65rem] tabular-nums opacity-60">
                {number}
              </span>
              {item.title}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default StepsTabs;
