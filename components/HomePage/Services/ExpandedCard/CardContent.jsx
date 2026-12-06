import { motion } from "framer-motion";
import { Steps } from "./Steps";
import { useEffect, useRef, useState } from "react";

const CardContent = ({ item }) => {
  const { title, photo, descriptions, steps } = item;

  const filtered = descriptions.slice(1, descriptions.length);
  const contentRef = useRef(null);
  const [scrollEdges, setScrollEdges] = useState({ top: false, bottom: false });

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const updateScrollEdges = () => {
      const maxScroll = content.scrollHeight - content.clientHeight;
      setScrollEdges({
        top: content.scrollTop > 1,
        bottom: maxScroll - content.scrollTop > 1,
      });
    };

    updateScrollEdges();
    content.addEventListener("scroll", updateScrollEdges, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollEdges);
    resizeObserver.observe(content);
    Array.from(content.children).forEach((child) =>
      resizeObserver.observe(child),
    );

    return () => {
      content.removeEventListener("scroll", updateScrollEdges);
      resizeObserver.disconnect();
    };
  }, [item]);

  return (
    <div className="relative z-20 flex min-h-0 min-w-0 w-full flex-1 overflow-hidden">
      <div
        ref={contentRef}
        data-lenis-prevent
        className="flex h-full min-h-0 w-full touch-pan-y flex-col overscroll-contain overflow-y-auto px-2 pt-10 pb-4 sm:gap-2 md:py-12 sm:px-3 lg:px-4 xl:px-6 2xl:px-8 max-w-8xl"
      >
        <motion.h1
          layoutId={title}
          className="p-0 pb-4 my-0  big-shoulders font-semibold uppercase leading-none text-4xl md:text-5xl lg:text-7xl 2xl:text-8xl tracking-wide text-neutral-content"
        >
          {title}
        </motion.h1>
        <motion.h3
          layoutId={descriptions[0].content}
          className="text-sm font-light leading-tight tracking-tight md:leading-tight md:tracking-wider xl:text-base opacity-100 text-neutral-content"
        >
          {descriptions[0].content}
        </motion.h3>
        <div className="flex flex-col gap-12 pt-1 pb-4 max-md:gap-0 max-md:pt-0 max-md:pb-0">
          <div className="flex flex-col gap-1 md:gap-2 ">
            {filtered.map((description, i) => (
              <motion.div
                key={description.content}
                variants={{
                  hidden: { filter: "blur(3px)", opacity: 0 },
                  visible: { filter: "blur(0px)", opacity: 1 },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.25 + i * 0.05,
                  ease: "easeInOut",
                }}
                className="flex flex-col gap-2"
              >
                <h3 className="text-base font-semibold leading-none tracking-wide md:text-lg xl:text-xl 2xl:text-3xl text-neutral-content">
                  {description.title}
                </h3>
                <h5
                  className={
                    "text-sm font-extralight   leading-snug tracking-tight  md:tracking-wider xl:text-base 2xl:text-lg  text-neutral-content " +
                    (description.title.length > 0 && " pl-2")
                  }
                >
                  {description.content}
                </h5>
              </motion.div>
            ))}
          </div>

          {steps.steps.length > 0 && <Steps steps={steps} />}
        </div>
      </div>
      {scrollEdges.top && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-10 bg-gradient-to-b from-secondary via-secondary/80 to-transparent"
        />
      )}
      {scrollEdges.bottom && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-12 bg-gradient-to-t from-secondary via-secondary/80 to-transparent"
        />
      )}
    </div>
  );
};

export default CardContent;
