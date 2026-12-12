import { motion } from "framer-motion";

const Header = ({ topRowY, bottomRowY }) => (
  <div className="flex flex-col justify-end text-right ">
    <div className="overflow-hidden">
      <motion.h2
        style={{ y: topRowY }}
        className="font-bold text-[3.5rem] big-shoulders max-w-5xl w-fit leading-none tracking-wide uppercase md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl text-neutral-content brightness-85"
      >
        Susținem amenajările
      </motion.h2>
    </div>
    <div className="overflow-hidden">
      <motion.h2
        style={{ y: bottomRowY }}
        className="font-black text-[4rem] big-shoulders max-w-5xl w-fit leading-none uppercase md:text-8xl lg:text-9xl xl:text-[6vw] 2xl:text-[6.5vw] text-base-content brightness-150 saturate-150"
      >
        sustenabile
      </motion.h2>
    </div>
  </div>
);

export default Header;
