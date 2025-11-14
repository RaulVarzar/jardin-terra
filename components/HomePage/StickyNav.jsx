import { motion } from "framer-motion";

const StickyNav = () => {
  return (
    <div className="fixed bottom-3 2xl:bottom-5 shadow-sm z-[100] flex flex-row rounded-full w-fit gap-24 xl:gap-28 2xl:gap-36 3xl:gap-48 inset-x-0 mx-auto text-neutral-content px-3 py-3 items-center bg-primary-content">
      <div className="flex flex-row text-xl tracking-wide px-4 2xl:px-8 ">
        <h1 className="font-medium brightness-85">Jardin</h1>
        <h1 className="font-bold">Terra</h1>
      </div>
      <div className="flex flex-row gap-2">
        <button className="px-6 py-2 font-light action-bord rounded-full hover:brightness-150 brightness-85 hover:scale-102 transition-all duration-300 tracking-wide uppercase  action-borde text-md">
          Contact
        </button>
        <button className="px-8 py-4 rounded-full font-semibold tracking-wide uppercase backdrop-brightness-115 hover:backdrop-brightness-125 duration-[400ms] transition-all ease-[(0.75,0,0.25,1)] hover:scale-102 action-border text-md">
          Incepe un proiect
        </button>
      </div>
    </div>
  );
};

export default StickyNav;
