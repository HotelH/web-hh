const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.8099315007544!2d-64.1781166!3d-31.4193624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432a29a2d8b3355%3A0xeb33aa3bfe8c69ef!2sParan%C3%A1%20126%2C%20X5000HXD%20C%C3%B3rdoba!5e0!3m2!1ses-419!2sar!4v1797971348658!5m2!1ses-419!2sar";

export default function UbicacionSection() {
  return (
    <section aria-label="Ubicación" className="w-full bg-[#272320]">
      <div className="relative h-[380px] w-full overflow-hidden md:h-[520px]">
        <iframe
          title="Ubicación de Hotel Harbor en Google Maps"
          src={MAP_EMBED_SRC}
          className="absolute inset-0 block h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}
