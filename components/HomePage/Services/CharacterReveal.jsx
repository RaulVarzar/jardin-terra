import { motion, useTransform } from "framer-motion";

const CharacterReveal = ({ progress }) => {
  const TEXT =
    "De la grădini decorative, grădini de legume și fructe, spații verzi publice sau locuri de joacă pentru copii, la Jardin Terra îți stăm la dispoziție cu o gamă largă de opțiuni. Oferim servicii de planificare, proiectare și reabilitare spații verzi, indiferent de destinație sau suprafață.";
  const splitText = TEXT.split(" ").concat(["  ", "  "]);

  return (
    <p className="flex gap-x-2 gap-y-1 flex-wrap justify-start text-neutral-content leading-5 sm:leading-tight  tracking-normal  font-light text-[1.38rem] sm:text-xl md:text-lg xl:text-xl 2xl:text-2xl max-w-2xl xl:max-w-3xl 3xl:max-w-[820px] 3xl:text-3xl md:tracking-normal opacity-80 ">
      {splitText.map((word, i) => {
        const start = i / splitText.length;
        const end = start + 3 / splitText.length;
        const colored = word == "Jardin" || word == "Terra";

        return (
          <Word
            key={i}
            range={[start, end]}
            progress={progress}
            colored={colored}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
};

export const Word = ({ children, range, progress, colored }) => {
  const opacity = useTransform(progress, range, ["10%", "100%"]);

  return (
    <motion.span
      className={
        "" +
        (colored &&
          "text-secondary-content  font-bold brightness-150 saturate-150")
      }
      style={{ opacity }}
    >
      {children}
    </motion.span>
  );
};

export default CharacterReveal;
