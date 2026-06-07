import Image from "next/image";

export default function FactoryStrip() {
  return (
    <div className="relative w-full h-[340px] sm:h-[460px] lg:h-[580px] overflow-hidden">
      <Image
        src="/factory.jpg"
        alt="Sedvik Industries roll forming machine production floor, Peenya, Bangalore"
        fill
        className="object-cover object-center"
        priority
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Caption bottom-left */}
      <div className="absolute bottom-0 left-0 p-6 sm:p-10 lg:p-14">
        <p className="text-white/50 text-xs font-mono tracking-[0.3em] uppercase mb-2">
          Our Facility
        </p>
        <p className="text-white font-display text-2xl sm:text-4xl lg:text-5xl leading-tight">
          MANUFACTURING SINCE 1986
        </p>
        <p className="text-white/60 text-sm mt-2 tracking-wide">
          Peenya Industrial Area, Bangalore
        </p>
      </div>
    </div>
  );
}
