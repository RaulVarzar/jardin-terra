import TitleRowReveal from "../../../utils/TitleRowReveal";

const Header = () => (
  <TitleRowReveal
    as="h2"
    className="flex flex-col items-end justify-end text-right"
  >
    <TitleRowReveal.Row
      startThreshold={0.15}
      endThreshold={0.4}
      className="font-bold text-[3.5rem] big-shoulders max-w-5xl w-fit leading-none tracking-wide uppercase md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl text-neutral-content brightness-85"
    >
      Susținem amenajările
    </TitleRowReveal.Row>
    <TitleRowReveal.Row
      startThreshold={0.16}
      endThreshold={0.4}
      className="font-black text-[4rem] big-shoulders max-w-5xl w-fit leading-none uppercase md:text-8xl lg:text-9xl xl:text-[6vw] 2xl:text-[6.5vw] text-base-content brightness-150 saturate-150"
    >
      sustenabile
    </TitleRowReveal.Row>
  </TitleRowReveal>
);

export default Header;
