import SiteNav from "@/components/SiteNav";
import { hotel } from "@/content/hotel";

export default function Hero() {
  const logo = hotel.gallery.find((image) => image.alt === "Logo");

  return (
    <section
      id="inicio"
      className="rounded-lg bg-[#F9A825] px-6 py-8 text-[#2b2118] shadow-sm"
    >
      <h1 className="sr-only text-[#2b2118]">Hotel Harbor</h1>

      <div className="mx-auto flex max-w-5xl justify-center">
        {logo && (
          <img
            src={logo.src}
            alt={logo.alt}
            className="h-auto w-full max-w-sm rounded-lg object-contain"
          />
        )}
      </div>

      <div className="mt-8 border-t border-[#2b2118]/25 pt-6">
        <div className="flex justify-center">
          <SiteNav />
        </div>
      </div>
    </section>
  );
}
