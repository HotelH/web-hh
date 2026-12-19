type ContactInfoProps = {
  address: string;
  phone: string;
  phoneHref: string;
  emails: string[];
  hours: string;
};

export default function ContactInfo({
  address,
  phone,
  phoneHref,
  emails,
  hours,
}: ContactInfoProps) {
  return (
    <address className="space-y-3 not-italic text-slate-700">
      <p>
        <span className="font-semibold">Dirección: </span>
        <span>{address}</span>
      </p>
      <p>
        <span className="font-semibold">Horario: </span>
        <span>{hours}</span>
      </p>
      <p>
        <span className="font-semibold">Teléfono: </span>
        <a href={phoneHref} className="text-amber-700 underline">
          {phone}
        </a>
      </p>
      <p>
        <span className="font-semibold">Correos: </span>
        {emails.map((email) => (
          <a
            key={email}
            href={`mailto:${email}`}
            className="mr-4 text-amber-700 underline"
          >
            {email}
          </a>
        ))}
      </p>
    </address>
  );
}