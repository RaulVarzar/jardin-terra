const ContactDetails = () => {
  return (
    <div className="flex flex-col w-full gap-4 sm:gap-8 items-center text-center justify-center">
      <h3 className="text-3xl font-semibold tracking-wider opacity-80 sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl">
        CONTACT
      </h3>
      <span className="flex flex-col items-center justify-center gap-2 text-base font-light tracking-wider w-fit md:gap-6 sm:text-md lg:text-xl opacity-60 h-fit">
        <div>
          <p> office@jardinterra.ro</p>
          <div className="w-16 h-0.5 bg-neutral-content opacity-30 mt-4 mx-auto"></div>
        </div>
        <div>
          <p>Cluj-Napoca, RO</p>
          <div className="w-16 h-0.5 bg-neutral-content opacity-30 mt-4 mx-auto"></div>
        </div>
        <div>
          <p>0737 837 383</p>
        </div>
      </span>
    </div>
  );
};

export default ContactDetails;
