import { useRef } from "react";
import { useScroll, motion, useTransform } from "framer-motion";
import TitleRowReveal from "../../utils/TitleRowReveal";
import WordOpacityAnimation from "../../utils/WordOpacityAnimation";

const Header = () => {
  const sectionRef = useRef(null);
  const trackedRef = useRef(null);

  const { scrollYProgress: titleProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "start 0"],
  });

  const dividerScaleX = useTransform(titleProgress, [0.3, 1], [0, 1]);
  const dividerOpacity = useTransform(titleProgress, [0.3, 0.67], [0, 1]);

  return (
    <motion.div ref={sectionRef} className="relative">
      <motion.div className="relative ">
        <motion.div
          // style={{ opacity: exitOpacity, y: exitY }}
          className=" pb-[5vh] min-h-screen -mt-[90vh] px-2 sm:px-4 lg:px-10 xl:px-16 2xl:px-24 will-change-transform sticky top-0 flex flex-col items-start justify-end gap-4 lg:gap-6 2xl:gap-8 mx-auto -z-0 w-screen "
        >
          <TitleRowReveal
            targetRef={trackedRef}
            className="flex max-w-[80vw] flex-wrap items-baseline gap-x-3 font-black leading-none tracking-wide text-left text-[12vw] md:text-[9vw] big-shoulders text-neutral-content"
          >
            <TitleRowReveal.Row
              startThreshold={0.2}
              endThreshold={0.55}
              className="whitespace-nowrap"
            >
              SERVICIILE
            </TitleRowReveal.Row>
            <TitleRowReveal.Row
              startThreshold={0.2}
              endThreshold={0.55}
              className="whitespace-nowrap"
            >
              NOASTRE
            </TitleRowReveal.Row>
          </TitleRowReveal>
          <motion.div className="flex w-full flex-col items-start gap-4 lg:gap-6 2xl:gap-8">
            <motion.div
              style={{ scaleX: dividerScaleX, opacity: dividerOpacity }}
              className="h-[1px] w-full origin-left bg-neutral-content/20"
            />

            <motion.div className="max-w-sm sm:max-w-lg md:max-w-3xl lg:max-w-4xl xl:max-w-5xl px-1 lg:px-2">
              <WordOpacityAnimation
                targetRef={trackedRef}
                startThreshold={0.16}
                completeThreshold={0.98}
                startOpacity={0}
                blur
                blurAmount={3}
                blurStartThreshold={0.19}
                blurCompleteThreshold={1}
                className="text-neutral-content leading-5 sm:leading-tight tracking-normal font-light text-[1.38rem] sm:text-xl md:text-lg xl:text-xl 2xl:text-2xl max-w-2xl xl:max-w-3xl 3xl:max-w-[820px] 3xl:text-3xl opacity-80"
                text="De la grădini decorative, grădini de legume și fructe, spații verzi publice sau locuri de joacă pentru copii, la Jardin Terra îți stăm la dispoziție cu o gamă largă de opțiuni. Oferim servicii de planificare, proiectare și reabilitare spații verzi, indiferent de destinație sau suprafață."
              />
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="h-[120vh] md:h-[150vh] w-0 " ref={trackedRef}></div>
      </motion.div>
    </motion.div>
  );
};

export default Header;
