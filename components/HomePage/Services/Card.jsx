import { Blur } from "../../utils/animations";
import { motion, useTransform } from "framer-motion";
import MagneticButton from "../../MagneticButton";
import Image from "next/image";
import SplitLinesAnimation from "../../utils/SplitLinesAnimation";
import { useEffect, useRef, useState } from "react";

import { BiExpandAlt } from "react-icons/bi";

const Card = ({ item, onClick, carouselX, carouselViewport }) => {
  const { id, title, photo, descriptions } = item;
  const cardRef = useRef(null);
  const [parallaxMetrics, setParallaxMetrics] = useState(null);

  useEffect(() => {
    const measureCard = () => {
      const card = cardRef.current;
      const viewport = carouselViewport.current;
      if (!card || !viewport) return;

      const cardRect = card.getBoundingClientRect();
      const viewportRect = viewport.getBoundingClientRect();

      setParallaxMetrics({
        offset: cardRect.left - viewportRect.left - carouselX.get(),
        cardWidth: cardRect.width,
        viewportWidth: viewport.clientWidth,
      });
    };

    measureCard();
    window.addEventListener("resize", measureCard);
    return () => window.removeEventListener("resize", measureCard);
  }, [carouselX, carouselViewport]);

  const parallaxInputRange = parallaxMetrics
    ? [
        -parallaxMetrics.offset - parallaxMetrics.cardWidth,
        parallaxMetrics.viewportWidth - parallaxMetrics.offset,
      ]
    : [-1, 0];
  const imageX = useTransform(
    carouselX,
    parallaxInputRange,
    parallaxMetrics ? [52, -52] : [0, 0],
  );

  return (
    <motion.div
      ref={cardRef}
      className="flex flex-col lg:flex-row relative bg-primary h-full  w-fit shadow-sm action-border  group z-50 lg:min-h-[600px] max-sm:max-w-[360px] lg:max-h-[640px] xl:max-h-[720px] 2xl:max-h-[800px] p-2 md:p-3  rounded-[14px] md:rounded-[20px] "
    >
      <ExpandButton setSelectedId={onClick} />

      <div className="-z-[10] touch-none h-full lg:w-[30vw]  w-full overflow-hidden shadow-md lg:aspect-4/5 aspect-square rounded-[10px]  md:rounded-[16px] ">
        <Blur delay={0.7} duration={1.5} className="w-full h-full">
          <motion.div layoutId={photo} className="w-full h-full relative">
            <motion.div
              style={{ x: imageX, scale: 1.16 }}
              className="absolute inset-0"
            >
              <Image
                src={`/images/${photo}.webp`}
                alt="project-img"
                fill={true}
                // sizes="(max-width: 768px) 80vw, 100vw"
                className="undraggable object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </Blur>
      </div>

      <div className="z-0 touch-pan-y w-fit max-w-md xl:max-w-lg 2xl:max-w-xl 3xl:max-w-3xl flex flex-col justify-start lg:justify-center gap-6 px-1 py-6 mx-auto overflow-auto lg:gap-8 sm:py-6 md:px-5 xl:px-8 ">
        <div className="flex flex-col md:gap-1 xl:gap-2">
          <motion.h1 layoutId={title} className="p-0 pb-2 sm:pb-4  my-0">
            <SplitLinesAnimation
              text={title}
              duration={1}
              stagger={0.1}
              once={false}
              className="max-md:text-pretty big-shoulders tracking-wide md:text-balance uppercase  font-bold leading-none text-3xl md:text-5xl lg:text-6xl 2xl:text-7xl text-neutral-content"
            />
          </motion.h1>

          <SplitLinesAnimation
            text={descriptions[0].content}
            layoutId={descriptions[0].content}
            duration={1}
            delay={0.2}
            stagger={0.1}
            className="text-sm brightness-75 max-sm:line-clamp-6 font-light leading-tight md:leading-snug md:tracking-wider sm:text-base text-balance md:text-md xl:text-lg text-neutral-content"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Card;

export const ExpandButton = ({ setSelectedId }) => {
  return (
    <motion.span
      onClick={setSelectedId}
      className="text-xl xl:text-2xl 3xl:text-3xl z-50  absolute max-lg:bottom-2  rounded-full right-6 lg:top-4 xl:top-4 xl:right-5  transition duration-300   text-base-content hover:brightness-150 2xl:scale-110"
    >
      <MagneticButton magnify={1.05} amount={[6, 6]}>
        <span className="w-full h-full hover:bg-secondary z-50 flex items-center justify-center p-4 md:p-4  rounded-full">
          <BiExpandAlt />
        </span>
      </MagneticButton>
    </motion.span>
  );
};
