import { motion } from "framer-motion";

import PricingCollapse from "./PricingCollapse";

import { GiReceiveMoney } from "react-icons/gi";
import { useLenis } from "lenis/react";
import { useEffect } from "react";

const ModalContent = () => {
  const lenisInstance = useLenis();
  useEffect(() => {
    lenisInstance.stop();
    return () => {
      lenisInstance.start();
    };
  }, []);

  return (
    <motion.div className="relative flex h-fit flex-col justify-center items-center max-w-5xl gap-2 md:gap-8 px-3 py-6 md:py-16 2xl:py-20 md:px-6 bg-primary rounded-2xl sm:rounded-3xl border border-opacity-10 border-neutral-content ">
      <div className="flex flex-col items-center md:flex-row gap-x-6 gap-y-2 lg:gap-8 w-full md:w-10/12">
        <motion.span
          initial={{ opacity: 0, scale: 0.3, y: 10, filter: "blur(5px)" }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.1, 1] }}
          className="text-neutral py-1 text-6xl md:text-6xl xl:text-8xl"
        >
          <GiReceiveMoney />
        </motion.span>
        <motion.h5
          initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.4, 0, 0.1, 1] }}
          className="w-full big-shoulders text-xl brightness-150 leading-tight my-3 tracking-wide text-left text-pretty  lg:text-2xl xl:text-3xl 2xl:text-4xl font-semibold  text-neutral"
        >
          La Jardin Terra, fiecare proiect este unic și are o ofertă de preț
          personalizată. Costurile pentru proiectarea spațiilor verzi sunt
          stabilite în funcție de diferite elemente, precum:
        </motion.h5>
      </div>
      <PricingCollapse />
    </motion.div>
  );
};

export default ModalContent;
