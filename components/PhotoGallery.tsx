type GalleryImage = { src: string; alt: string };

export default function PhotoGallery({ images }: { images: GalleryImage[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {images.map((image) => (
        <li key={image.src}>
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-64 w-full rounded-lg object-cover"
          />
        </li>
      ))}
    </ul>
  );
}