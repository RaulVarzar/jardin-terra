import { Blur } from "../../utils/animations";
import { motion, useTransform } from "framer-motion";
import MagneticButton from "../../MagneticButton";
import Image from "next/image";
import SplitLinesAnimation from "../../utils/SplitLinesAnimation";
import { useEffect, useRef, useState } from "react";

import { BiExpandAlt } from "react-icons/bi";

const Card = ({
  item,
  onClick,
  carouselX,
  carouselViewport,
}) => {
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
    parallaxMetrics ? ["12%", "-12%"] : [0, 0],
  );

  return (
    <motion.div
      ref={cardRef}
      className="relative z-50 grid h-[78svh] w-[calc(100vw-2rem)] max-w-[360px] grid-cols-1 grid-rows-[5fr_7fr] rounded-[8px] bg-primary p-2 md:p-3 shadow-sm action-border group max-sm:h-auto max-sm:w-full max-sm:max-w-none max-sm:grid-rows-[auto_auto] sm:h-[80svh] sm:w-[min(74vw,474px)] sm:max-w-none sm:grid-rows-[6fr_6fr] md:rounded-[20px]  lg:aspect-[8/5] lg:h-auto lg:w-[min(80vw,1200px)] lg:grid-cols-2 lg:grid-rows-1"
    >
      <div className="-z-[10] relative h-full w-auto max-w-full touch-none touch-pan-y aspect-[5/4] place-self-center overflow-hidden rounded-[6px] shadow-md max-sm:h-auto max-sm:w-full max-sm:max-w-none max-sm:aspect-video sm:aspect-[5/4] md:rounded-[16px] lg:aspect-[4/5]">
        <Blur delay={0.7} duration={1.5} className="w-full h-full ">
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

      <div className="z-0 h-full overflow-x-clip min-w-0 w-full touch-pan-y flex flex-col justify-start lg:justify-start gap-6 px-1 py-4 mx-auto overflow-auto lg:gap-8 sm:py-6 md:px-5 xl:px-8 max-sm:h-auto max-sm:overflow-visible max-sm:pb-10">
        <div className="flex flex-col md:gap-1 xl:gap-2">
          <motion.h1 layoutId={title} className="p-0 pb-2 sm:pb-4  my-0">
            <SplitLinesAnimation
              text={title}
              duration={1}
              stagger={0.1}
              once={false}
              className="max-md:text-pretty big-shoulders tracking-wide md:text-balance uppercase  font-black leading-none text-3xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl text-neutral-content"
            />
          </motion.h1>

          <div className="max-sm:max-h-[6em] max-sm:overflow-hidden max-sm:text-sm max-sm:leading-tight max-sm:fade-bottom">
            <SplitLinesAnimation
              text={descriptions[0].content}
              layoutId={descriptions[0].content}
              duration={1}
              delay={0.2}
              stagger={0.1}
              className="text-[0.9rem] brightness-75 font-light leading-tight md:leading-snug md:tracking-wider sm:text-base text-balance lg:text-base 2xl:text-md text-neutral-content"
            />
          </div>
        </div>
      </div>

      <ExpandButton setSelectedId={onClick} />
    </motion.div>
  );
};

export default Card;

export const ExpandButton = ({ setSelectedId }) => {
  return (
    <motion.span
      onClick={setSelectedId}
      className="text-lg xl:text-2xl 3xl:text-3xl z-50  absolute max-lg:bottom-0  rounded-full right-1 lg:bottom-4 xl:bottom-4 xl:right-5  transition duration-300   text-base-content hover:brightness-150 2xl:scale-110"
    >
      <MagneticButton magnify={1.05} amount={[6, 6]}>
        <span className="w-full h-full hover:bg-secondary z-50 flex items-center justify-center p-4 md:p-4  rounded-full">
          <BiExpandAlt />
        </span>
      </MagneticButton>
    </motion.span>
  );
};
