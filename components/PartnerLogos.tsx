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
            className="flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl border border-white/15 bg-white/95 px-1.5 py-2 shadow-sm sm:flex-none sm:px-3"
          >
            <div className="relative h-8 w-full sm:h-10 sm:w-20">
              <Image
                src={partner.src}
                alt={partner.name}
                fill
                sizes="(max-width: 639px) 64px, 80px"
                className="object-contain"
              />
            </div>
            <span className="break-words text-center text-[9px] font-semibold leading-tight text-[#312D63] sm:text-[10px]">
              {partner.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
