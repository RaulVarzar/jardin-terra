import { motion } from "framer-motion";
import { BsChevronContract } from "react-icons/bs";

const CloseButton = ({ closeCard }) => {
  return (
    <motion.span
      onClick={closeCard}
      className="text-3xl rotate-45 md:text-3xl z-50 cursor-pointer absolute top-4 lg:text-4xl right-4 p-3  md:p-4  transition-colors duration-200 text-base-content  hover:text-error hover:brightness-125 hover:scale-95"
    >
      <BsChevronContract />
    </motion.span>
  );
};
export default CloseButton;
