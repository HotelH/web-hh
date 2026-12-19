import ServiceList from "@/components/ServiceList";
import PhotoGallery from "@/components/PhotoGallery";
import ContactInfo from "@/components/ContactInfo";
import { hotel } from "@/content/hotel";

export default function Inicio() {
  return (
    <>
      <section id="inicio" className="space-y-6 rounded-lg bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-heading">Inicio</h1>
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
        <PhotoGallery images={hotel.gallery} />
      </section>

      <section id="contacto" className="mt-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-heading">Contacto</h2>
        <p className="text-ink">Bienvenido a HotelHarbor.net. Estamos a tu disposición.</p>
        <ContactInfo
          address={hotel.contact.address}
          phone={hotel.contact.phone}
          phoneHref={hotel.contact.phoneHref}
          emails={hotel.contact.emails}
          hours={hotel.contact.hours}
        />
      </section>
    </>
  );
}