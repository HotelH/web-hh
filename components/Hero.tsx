import SiteNav from "@/components/SiteNav";
import { hotel } from "@/content/hotel";

export default function Hero() {
  const logo = hotel.gallery.find((image) => image.alt === "Logo");
  const lobby = hotel.gallery.find((image) => image.alt === "Lobby");

  return (
    <section
      id="inicio"
      className="rounded-lg bg-[#F9A825] px-6 py-8 text-[#2b2118] shadow-sm"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full justify-center md:w-1/2">
          {logo && (
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-auto w-full max-w-sm rounded-lg object-contain"
            />
          )}
        </div>

        <div className="flex w-full flex-col items-center gap-4 md:w-1/2">
          {lobby && (
            <img
              src={lobby.src}
              alt={lobby.alt}
              className="aspect-[19/4] w-full rounded-sm object-cover shadow-sm"
            />
          )}
          <h1 className="w-full border-y border-[#2b2118] py-2 text-center text-4xl font-light tracking-wide text-[#2b2118] sm:text-5xl">
            Hotel Harbor
          </h1>
        </div>
      </div>

      <div className="mt-8 border-t border-[#2b2118]/25 pt-6">
        <div className="flex justify-center">
          <SiteNav />
        </div>
      </div>
    </section>
  );
}
