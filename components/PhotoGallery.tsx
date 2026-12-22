"use client";

import { useState } from "react";

type GalleryImage = { src: string; alt: string };

export default function PhotoGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  if (count === 0) return null;

  const previous = () => setIndex((current) => (current - 1 + count) % count);
  const next = () => setIndex((current) => (current + 1) % count);

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotogalería"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") previous();
        if (event.key === "ArrowRight") next();
      }}
      className="relative focus-visible:outline-2 focus-visible:outline-[#272320]"
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((image) => (
            <div key={image.src} className="w-full shrink-0">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-80 w-full object-cover sm:h-[32rem]"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={previous}
        aria-label="Foto anterior"
        className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-[#272320]/75 px-3 py-1.5 text-xl text-white hover:bg-[#272320]"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Foto siguiente"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-[#272320]/75 px-3 py-1.5 text-xl text-white hover:bg-[#272320]"
      >
        ›
      </button>

      <div className="mt-3 flex justify-center gap-2">
        {images.map((image, slide) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setIndex(slide)}
            aria-label={`Ver ${image.alt}`}
            aria-current={slide === index ? "true" : undefined}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              slide === index ? "bg-[#272320]" : "bg-[#272320]/35 hover:bg-[#272320]/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
