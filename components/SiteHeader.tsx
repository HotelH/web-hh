import SiteNav from "./SiteNav";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-[#272320] shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <a href="#inicio" className="text-2xl font-bold text-white">
          HotelHarbor.com
        </a>
        <SiteNav />
      </div>
    </header>
  );
}