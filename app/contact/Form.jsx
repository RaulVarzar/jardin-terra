const fieldClassName =
  "block w-full rounded-2xl border border-neutral-content/20 bg-accent px-6 py-4 text-base tracking-wider text-neutral-content transition-colors placeholder:text-neutral-content/50 focus:border-neutral-content/70 focus:outline-none focus:ring-2 focus:ring-neutral-content/20 sm:text-lg";

const labelClassName = "mb-2 block text-sm font-light text-neutral-content sm:text-base";

const Form = () => {
  function handleForm(e) {
    e.preventDefault();
    console.log("sent");
  }

  return (
    <form onSubmit={handleForm} className="mt-10 w-full">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClassName}>
            Nume
          </label>
          <input
            type="text"
            name="name"
            id="name"
            autoComplete="name"
            required
            className={fieldClassName}
            placeholder="Numele tău"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClassName}>
            Adresă de email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            required
            className={fieldClassName}
            placeholder="adresa@exemplu.ro"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClassName}>
            Mesajul tău
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            className={`${fieldClassName} resize-y`}
            placeholder="Scrie mesajul aici..."
          />
        </div>
      </div>
      <button
        type="submit"
        className="group mt-5 flex items-center gap-6 rounded-md border border-neutral-content px-8 py-3 text-lg text-neutral-content opacity-60 transition duration-300 hover:opacity-100"
      >
        Trimite
        <i
          aria-hidden="true"
          className="fa-regular fa-paper-plane transition-transform duration-300 group-hover:rotate-45"
        ></i>
      </button>
    </form>
  );
};

export default Form;
