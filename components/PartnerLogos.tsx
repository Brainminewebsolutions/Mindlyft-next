import Image from "next/image";

const PARTNERS = [
  { src: "/images/cdac.png", name: "CDAC" },
  { src: "/images/kalam%20center.png", name: "Kalam Centre" },
  { src: "/images/c3ihub.png", name: "C3iHub, IIT Kanpur" },
];

export default function PartnerLogos({ className = "" }: { className?: string }) {
  return (
    <div
      aria-label="Institutional partners"
      className={`flex flex-wrap items-center justify-center gap-3 ${className}`}
    >
      {PARTNERS.map((partner) => (
        <div
          key={partner.name}
          className="flex min-w-[92px] flex-col items-center gap-1 rounded-xl border border-white/15 bg-white/95 px-3 py-2 shadow-sm"
        >
          <div className="relative h-10 w-20">
            <Image
              src={partner.src}
              alt={partner.name}
              fill
              sizes="80px"
              className="object-contain"
            />
          </div>
          <span className="text-center text-[10px] font-semibold leading-tight text-[#312D63]">
            {partner.name}
          </span>
        </div>
      ))}
    </div>
  );
}
