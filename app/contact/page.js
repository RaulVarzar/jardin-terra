import ContactDetails from "./ContactDetails";
import ContactForm from "./ContactForm";

import Link from "next/link";
import { RiHome5Line } from "react-icons/ri";

const Contact = () => {
  return (
    <div className="relative flex flex-col min-h-screen bg-base-300 lg:flex-row">
      <Link
        href="/"
        aria-label="Înapoi la pagina principală"
        className="fixed left-4 top-4 z-50 grid size-12 place-items-center rounded-full bg-primary-content text-2xl text-neutral-content transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-content sm:left-10 sm:top-10 sm:size-14 sm:text-3xl xl:size-16 xl:text-4xl"
      >
        <RiHome5Line aria-hidden="true" />
      </Link>
      <div className="flex items-center sticky top-0 h-fit lg:w-1/3 w-full justify-center min-w-fit lg:h-screen lg:justify-center lg:pl-20 2xl:pl-24 3xl:px-36 max-lg:min-h-[50vh] grow text-neutral-content">
        <ContactDetails />
      </div>
      <ContactForm />
    </div>
  );
};

export default Contact;
