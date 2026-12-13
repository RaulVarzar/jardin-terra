"use client";

import { motion } from "framer-motion";

import CarouselSharedOverlay from "./CarouselSharedOverlay";

import Header from "./Header";

const ServicesSection = () => {
  return (
    <section id="servicii">
      <div className="relative flex flex-col items-start gap-2 ">
        <Header />

        <motion.div className="relative -mt-[0vh] w-full ">
          <CarouselSharedOverlay />
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

export const Expanded = ({ item, layoutId }) => {
  return (
    <motion.div layoutId={layoutId} className="h-96 w-96 bg-base-300">
      <motion.p>{item.id}</motion.p>
      <p>{item.title}</p>
      <img
        src={`/images/${item.photo}.jpg`}
        className="object-cover w-48 h-48 rounded-lg "
        alt="project-img"
      />
    </motion.div>
  );
};
