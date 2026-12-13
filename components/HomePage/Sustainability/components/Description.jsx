import { useState } from "react";
import { motion } from "framer-motion";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import SplitLinesAnimation from "../../../utils/SplitLinesAnimation";
import WordOpacityAnimation from "../../../utils/WordOpacityAnimation";

const DESCRIPTIONS = [
  "Serviciile noastre de proiectare și amenajare a spațiilor verzi implică și evaluarea impactului activității noastre asupra mediului. În procesul de evaluare, ținem cont de responsabilitatea ecologică a spațiului, de biodiversitatea acestuia și compoziția materialelor utilizate.",
  "Ne iubim munca la fel de mult cum iubim și mediul care ne înconjoară. De aceea, îl ocrotim și îl cinstim prin tot ceea ce facem, de la tehnologiile utilizate în procesul de proiectare, la materialele naturale folosite și impactul lucrărilor noastre asupra naturii. ",
  "Spațiile verzi și grădinile sustenabile necesită o proiectare și o întreținere realizate într-un mod ecologic. Ele sunt gestionate astfel încât să minimizeze impactul negativ asupra mediului înconjurător și să contribuie la protejarea și îmbunătățirea sănătății și a ecosistemelor. ",
];

const Description = ({}) => {
  const [activeDescription, setActiveDescription] = useState(0);

  const changeDescription = (direction) => {
    setActiveDescription(
      (current) =>
        (current + direction + DESCRIPTIONS.length) % DESCRIPTIONS.length,
    );
  };

  return (
    <motion.div className="flex justify-start grow  items-end pt-4 md:pt-6 xl:pt-8">
      <div className="w-full max-w-3xl xl:max-w-2xl 3xl:max-w-3xl">
        <div className="grid w-full">
          {/* {DESCRIPTIONS.map((description, index) => (
            <div
              key={description}
              aria-hidden={activeDescription !== index}
              className="col-start-1 row-start-1"
            >
              <div className="opacity-75">
                <SplitLinesAnimation
                  isActive={activeDescription === index}
                  duration={1.2}
                  initialDelay={0.3}
                  exitDuration={0.6}
                  exitStagger={0.06}
                  text={description}
                  textAlign="left"
                  className="text-base sm:text-md max-w-3xl max-md:pl-4 md:text-lg 2xl:text-2xl text-pretty text-center md:text-right leading-tight sm:leading-snug md:tracking-wide text-neutral-content opacity-80 font-light"
                />
              </div>
            </div>
          ))} */}

          <WordOpacityAnimation
            startThreshold={0.1}
            completeThreshold={0.4}
            startOpacity={0.05}
            blur
            blurAmount={3}
            blurStartThreshold={0.13}
            blurCompleteThreshold={0.4}
            className="text-base sm:text-md max-w-3xl max-md:pl-4 md:text-lg 2xl:text-2xl text-pretty  text-right leading-tight sm:leading-snug md:tracking-wide text-neutral-content opacity-80 font-light"
            text="Serviciile noastre de proiectare și amenajare a spațiilor verzi implică și evaluarea    impactului activității noastre asupra mediului. În procesul de evaluare, ținem cont de responsabilitatea ecologică a spațiului, de biodiversitatea acestuia și compoziția materialelor utilizate."
          />
        </div>
        {/* <div className="mt-3 flex justify-center gap-3 md:justify-start">
          <button
            type="button"
            aria-label="Previous sustainability description"
            onClick={() => changeDescription(-1)}
            className="flex size-9 items-center justify-center text-xl text-base-content opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-base-content"
          >
            <GoChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next sustainability description"
            onClick={() => changeDescription(1)}
            className="flex size-9 items-center justify-center text-xl text-base-content opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-base-content"
          >
            <GoChevronRight aria-hidden="true" />
          </button>
        </div> */}
      </div>
    </motion.div>
  );
};

export default Description;
