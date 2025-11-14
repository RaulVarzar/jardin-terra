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
    <motion.div className="relative group z-[9999999999] flex flex-col lg:flex-row max-h-[95vh] lg:max-w-[95vw] min-h-[75vh] md:p-6 2xl:p-8 h-full p-4 max-w-screen-xl rounded-2xl bg-secondary  ">
      <CloseButton closeCard={onClick} />

      <CardImage photo={item.photo} />

      <CardContent item={item} />
    </motion.div>
  );
};

export default ExpandedCard;
