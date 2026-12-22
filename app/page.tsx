import ServiceList from "@/components/ServiceList";
import PhotoGallery from "@/components/PhotoGallery";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import { hotel } from "@/content/hotel";

export default function Inicio() {
  const backLobby = hotel.gallery.find((image) => image.alt === "Back Lobby");
  const galleryImages = hotel.gallery.filter((image) => image.alt !== "Back Lobby");
  const mapQuery = encodeURIComponent(hotel.contact.address);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Hero />


        {backLobby && (
          <section
            aria-label="Vista del hotel"
            className="relative min-h-[60vh] w-full bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url("${backLobby.src}")` }}
          >
            <div className="absolute inset-0 bg-black/25" />
            <div className="relative flex min-h-[60vh] items-end justify-center px-4 py-10">
              <p className="rounded bg-black/35 px-6 py-3 text-center text-2xl font-light tracking-wide text-white sm:text-3xl">
                Hotel Harbor · Córdoba
              </p>
            </div>
          </section>
        )}

        <section aria-label="Ubicación" className="w-full bg-[#272320]">
          <div className="mx-auto max-w-6xl px-4 py-8">
            <h2 className="text-2xl font-semibold text-white">Dónde estamos</h2>
            <p className="mt-2 text-white/80">{hotel.contact.address}</p>
          </div>
          <div className="h-[420px] w-full">
            <iframe
              title="Ubicación de Hotel Harbor en Google Maps"
              src={mapSrc}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
        <section className="mt-8 space-y-6 rounded-lg bg-white p-6 shadow-sm">
          <p className="text-2xl font-semibold text-heading">{hotel.name}</p>
          <p className="text-xl text-ink">{hotel.tagline}</p>
          <p className="text-ink">{hotel.introduction}</p>
          <h2 className="text-xl font-semibold text-heading">Servicios destacados</h2>
          <ServiceList services={hotel.services} />
          <a
            href="#fotogaleria"
            className="inline-block rounded bg-accent px-4 py-2 font-semibold text-white hover:brightness-95"
          >
            Descubre nuestro hotel
          </a>
        </section>

        <section id="sobre-nosotros" className="mt-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-heading">Sobre nosotros</h2>
          <p className="text-ink">{hotel.introduction}</p>
        </section>

        <section id="servicios" className="mt-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-heading">Servicios</h2>
          <ServiceList services={hotel.services} />
        </section>

        <section id="fotogaleria" className="mt-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-heading">Fotogalería</h2>
          <p className="text-ink">Conoce nuestras habitaciones y instalaciones.</p>
          <PhotoGallery images={galleryImages} />
        </section>
      </div>
         <ContactSection />


    </>
  );
}
