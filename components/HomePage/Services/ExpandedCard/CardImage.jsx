import { motion } from "framer-motion";
import Image from "next/image";

const CardImage = ({ photo }) => {
  return (
    <motion.div
      layoutId={photo}
      className="relative z-10 h-auto w-full max-w-none shrink-0 aspect-[5/4] overflow-hidden rounded-xl sm:aspect-video md:rounded-2xl xl:h-full xl:w-auto xl:aspect-[4/5] xl:self-center"
    >
      <Image
        src={`/images/${photo}.webp`}
        alt="project-img"
        fill={true}
        style={{ objectFit: "cover" }}
        // sizes="(max-width: 768px) 80vw, 100vw "
      />
    </motion.div>
  );
};

export default CardImage;
