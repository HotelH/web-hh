import { hotel } from "@/content/hotel";

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export default function ContactSection() {
  const { contact } = hotel;
  const bg = hotel.gallery.find((image) => image.alt === "Zona común del hotel");

  return (
    <section id="contacto" className="relative mt-8 overflow-hidden">
      {bg && (
        <img
          src={bg.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm"
        />
      )}
      <div className="absolute inset-0 bg-[#272320]/65" />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:items-start">
        <div className="rounded-lg bg-white/95 p-6 shadow-lg backdrop-blur-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Contacto
          </p>
          <h2 className="mt-2 text-3xl font-light text-heading">Escríbenos</h2>
          <p className="mt-2 text-ink">
            Estamos a tu disposición. Completa el formulario y te responderemos a la brevedad.
          </p>

          <form className="mt-6 space-y-4" action="#" method="post">
            <div>
              <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-heading">
                Nombre completo
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                className="w-full rounded border border-black/15 bg-white px-3 py-2 text-ink outline-none ring-accent/40 placeholder:text-ink/40 focus:border-accent focus:ring-2"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-heading">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="tu@email.com"
                className="w-full rounded border border-black/15 bg-white px-3 py-2 text-ink outline-none ring-accent/40 placeholder:text-ink/40 focus:border-accent focus:ring-2"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-heading">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="¿En qué podemos ayudarte?"
                className="w-full resize-y rounded border border-black/15 bg-white px-3 py-2 text-ink outline-none ring-accent/40 placeholder:text-ink/40 focus:border-accent focus:ring-2"
              />
            </div>

            <button
              type="submit"
              className="inline-block rounded bg-accent px-5 py-2.5 font-semibold text-white hover:brightness-95"
            >
              Enviar mensaje
            </button>
          </form>
        </div>

        <div className="rounded-lg bg-[#272320]/75 p-6 text-white shadow-lg backdrop-blur-sm md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F9A825]">
            Información de contacto
          </p>
          <h2 className="mt-2 text-3xl font-light">Hotel Harbor</h2>
          <p className="mt-3 text-white/80">
            Bienvenido a HotelHarbor.net. Estamos a tu disposición.
          </p>

          <div className="mt-8 space-y-5 text-white/90">
            <p className="flex items-start gap-3">
              <span className="mt-0.5 text-[#F9A825]"><MapPinIcon /></span>
              <span>
                <span className="block text-sm font-semibold text-white">Dirección</span>
                {contact.address}
              </span>
            </p>

            <p className="flex items-start gap-3">
              <span className="mt-0.5 text-[#F9A825]"><PhoneIcon /></span>
              <span>
                <span className="block text-sm font-semibold text-white">Teléfono</span>
                <a href={contact.phoneHref} className="hover:text-[#F9A825]">
                  {contact.phone}
                </a>
              </span>
            </p>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-[#F9A825]"><MailIcon /></span>
              <div>
                <span className="block text-sm font-semibold text-white">Correos</span>
                <div className="flex flex-col">
                  {contact.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="hover:text-[#F9A825]">
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <p className="flex items-start gap-3">
              <span className="mt-0.5 text-[#F9A825]"><ClockIcon /></span>
              <span>
                <span className="block text-sm font-semibold text-white">Horario</span>
                {contact.hours}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
