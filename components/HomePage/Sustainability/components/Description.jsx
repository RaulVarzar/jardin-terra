import { motion } from "framer-motion";
import WordOpacityAnimation from "../../../utils/WordOpacityAnimation";

const DESCRIPTIONS = [
  "Serviciile noastre de proiectare și amenajare a spațiilor verzi implică și evaluarea impactului activității noastre asupra mediului. În procesul de evaluare, ținem cont de responsabilitatea ecologică a spațiului, de biodiversitatea acestuia și compoziția materialelor utilizate.",
  "Ne iubim munca la fel de mult cum iubim și mediul care ne înconjoară. De aceea, îl ocrotim și îl cinstim prin tot ceea ce facem, de la tehnologiile utilizate în procesul de proiectare, la materialele naturale folosite și impactul lucrărilor noastre asupra naturii. ",
  "Spațiile verzi și grădinile sustenabile necesită o proiectare și o întreținere realizate într-un mod ecologic. Ele sunt gestionate astfel încât să minimizeze impactul negativ asupra mediului înconjurător și să contribuie la protejarea și îmbunătățirea sănătății și a ecosistemelor. ",
];

const Description = ({}) => {
  return (
    <motion.div className="flex justify-start grow  items-end pt-4 md:pt-6 xl:pt-8">
      <div className="w-full max-w-3xl xl:max-w-2xl 3xl:max-w-3xl">
        <div className="grid w-full">
          <WordOpacityAnimation
            startThreshold={0.4}
            completeThreshold={0.74}
            startOpacity={0}
            blur
            blurAmount={2}
            blurStartThreshold={0.43}
            blurCompleteThreshold={0.78}
            className="text-base sm:text-md max-w-3xl max-md:pl-4 md:text-lg 2xl:text-2xl text-pretty  text-right leading-tight sm:leading-snug md:tracking-wide text-neutral-content opacity-80 font-light"
            text="Serviciile noastre de proiectare și amenajare a spațiilor verzi implică și evaluarea    impactului activității noastre asupra mediului. În procesul de evaluare, ținem cont de responsabilitatea ecologică a spațiului, de biodiversitatea acestuia și compoziția materialelor utilizate."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Description;
