type Service = { title: string; description: string };

export default function ServiceList({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {services.map((service) => (
        <li
          key={service.title}
          className="rounded-lg border border-surface bg-white p-4 shadow-sm"
        >
          <h3 className="border-t-4 border-accent pt-2 text-lg font-semibold text-heading">
            {service.title}
          </h3>
          <p className="mt-2 text-ink">{service.description}</p>
        </li>
      ))}
    </ul>
  );
}