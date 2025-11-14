import { motion } from "framer-motion";
import Image from "next/image";

const CardImage = ({ photo }) => {
  return (
    <motion.div
      layoutId={photo}
      className="z-10 relative h-auto max-w-3xl w-2/3  rounded-2xl lg:rounded- overflow-hidden"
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
