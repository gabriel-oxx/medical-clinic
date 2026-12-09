import Image from "next/image";

interface BrandMarkProps {
  variant?: "light" | "dark";
}

export function BrandMark({ variant = "light" }: BrandMarkProps) {
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-xl ${
          isDark
            ? "bg-[#F9F7F3] ring-1 ring-[#F9F7F3]/20"
            : "bg-transparent"
        }`}
      >
        <Image
          src="/images/logo-auris.jpg"
          alt="Emblema Auris Odontologia Digital"
          width={96}
          height={96}
          priority
          className={`h-full w-full object-cover scale-[3.3] translate-y-[22%] ${
            isDark ? "" : "mix-blend-multiply"
          }`}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-semibold tracking-[0.22em] uppercase ${
            isDark ? "text-[#F9F7F3]" : "text-[#234E46]"
          }`}
        >
          AURIS
        </span>
        <span
          className={`mt-1 text-[9.5px] font-medium tracking-[0.2em] uppercase ${
            isDark ? "text-[#EFECE6]/80" : "text-[#234E46]/75"
          }`}
        >
          Odontologia Digital
        </span>
      </span>
    </span>
  );
}
