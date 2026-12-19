import Image from "next/image";

const PARTNERS = [
  { src: "/images/cdaclogo.jpeg", name: "C-DAC ACTS" },
  { src: "/images/c3ihub.png", name: "C3iHub, IIT Kanpur" },
];

export default function PartnerLogos({
  className = "",
  dark = false,
  centered = false,
}: {
  className?: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex w-full flex-col items-center !pb-2 ${
        centered ? "mx-auto sm:items-center" : "sm:w-fit sm:items-start"
      } ${className}`}
    >
      <p
        className={`!mb-3.5 text-center text-[11.5px] font-semibold leading-tight sm:text-xs ${
          centered ? "text-center" : "sm:text-left"
        } ${dark ? "text-white/85" : "text-[#312D63]/80"}`}
      >
        Courses offered at MindLyft AI by
      </p>
      <div
        aria-label="Institutional partners"
        className={`flex w-full flex-nowrap items-stretch justify-center gap-2.5 sm:w-fit sm:gap-3.5 ${
          centered ? "justify-center" : "sm:justify-start"
        }`}
      >
        {PARTNERS.map((partner) => (
          <div
            key={partner.name}
            className="flex min-w-0 flex-1 flex-col items-center gap-1.5 rounded-2xl border-2 border-[#D6D2F0]/80 bg-white px-3.5 py-2.5 shadow-[0_10px_28px_rgba(49,45,99,0.16)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#534C9F]/60 sm:flex-none sm:px-5 sm:py-3"
          >
            <div className="relative h-12 w-full sm:h-14 sm:w-32">
              <Image
                src={partner.src}
                alt={partner.name}
                fill
                sizes="(max-width: 639px) 112px, 128px"
                className="object-contain"
              />
            </div>
            <span className="whitespace-nowrap text-center text-[11px] font-bold leading-tight tracking-wide text-[#312D63] sm:text-xs">
              {partner.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
