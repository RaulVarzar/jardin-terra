"use client";

import Form from "./Form";

const ContactForm = () => {
  return (
    <div className="relative flex flex-col items-start justify-center overflow-clip bg-secondary py-12 text-4xl text-neutral-content lg:w-2/3 max-lg:rounded-t-2xl lg:rounded-l-4xl">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 sm:px-8 lg:px-12">
        <h3 className="max-w-4xl text-lg font-semibold leading-tight sm:text-xl xl:text-3xl 3xl:text-4xl">
          Completează formularul ca să avem un punct de pornire. Acesta poate fi
          începutul unei prietenii frumoase.
        </h3>

        <Form />
      </div>
    </div>
  );
};

export default ContactForm;
