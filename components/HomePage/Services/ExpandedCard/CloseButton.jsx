import { motion } from "framer-motion";
import { BsChevronContract } from "react-icons/bs";

const CloseButton = ({ closeCard }) => {
  return (
    <motion.span
      onClick={closeCard}
      className=" z-50 cursor-pointer rotate-45 absolute bottom-4 right-4 p-2 text-2xl transition-colors duration-200 text-red-500 hover:text-error hover:brightness-125 hover:scale-95 2xl:p-4 2xl:text-4xl max-2xl:top-full max-2xl:left-1/2 max-2xl:right-auto max-2xl:mt-4 max-2xl:-translate-x-1/2"
    >
      <BsChevronContract />
    </motion.span>
  );
};
export default CloseButton;
