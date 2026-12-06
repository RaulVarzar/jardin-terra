import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect } from "react";
import CardImage from "./CardImage";
import CardContent from "./CardContent";
import CloseButton from "./CloseButton";

const ExpandedCard = ({ item, onClick }) => {
  const lenisInstance = useLenis();
  useEffect(() => {
    lenisInstance.stop();
    return () => {
      lenisInstance.start();
    };
  }, []);

  return (
    <motion.div className="relative group z-[9999999999] flex h-[90dvh] max-h-[95dvh] min-h-[75dvh] min-w-0 max-lg:w-[calc(100vw-2rem)] max-lg:max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl bg-secondary p-2.5 md:p-4 2xl:p-8 max-w-5xl lg:w-[min(95vw,115vh)] xl:w-[95vw] xl:max-w-[90vw] 3xl:max-w-[1800px] xl:flex-row max-md:w-[calc(100vw-1rem)] max-md:max-w-[calc(100vw-1rem)] max-2xl:h-[85dvh] max-2xl:max-h-[85dvh] max-2xl:min-h-[85dvh] max-md:h-[min(90dvh,calc(100dvh-91px))] max-md:max-h-[min(90dvh,calc(100dvh-91px))] max-md:min-h-[min(90dvh,calc(100dvh-91px))] max-2xl:overflow-visible">
      <CloseButton closeCard={onClick} />

      <CardImage photo={item.photo} />

      <CardContent item={item} />
    </motion.div>
  );
};

export default ExpandedCard;
