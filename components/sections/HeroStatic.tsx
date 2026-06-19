import Image from "next/image";
import { MessageSquare, Phone, Upload } from "lucide-react";

const proofPoints = [
  "CNC turning and machining",
  "Bottle change parts",
  "Shafts, gears, feed screws",
  "Fabrication and sheet metal",
];

export default function HeroStatic() {
  return (
    <section
      aria-label="Prema Engineering Works precision manufacturing"
      className="relative overflow-hidden bg-[#f4f6f8] px-4 pb-10 pt-24 sm:px-6 md:pt-28 lg:px-10"
    >
      <div className="mx-auto grid max-w-[1420px] gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase text-[#c84516]">
            Prema Engineering Works
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[0.94] text-[#111317] sm:text-6xl md:text-7xl lg:text-8xl">
            Precision machining for industrial components.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#3c4652] md:text-xl">
            CNC machining, CNC turning, fabrication, sheet metal job work, reverse
            engineering, and custom machine parts for packaging, beverage, pharma,
            FMCG, and OEM machinery.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+919318988252"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#111317] px-5 text-sm font-bold uppercase text-white transition hover:bg-[#c84516]"
            >
              <Phone size={17} aria-hidden="true" />
              Call +91 93189 88252
            </a>
            <a
              href="https://wa.me/919318988252?text=Hi%2C%20I%20need%20a%20quotation%20for%20custom%20machined%20parts."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#aeb7c2] bg-white px-5 text-sm font-bold uppercase text-[#111317] transition hover:border-[#c84516] hover:text-[#c84516]"
            >
              <MessageSquare size={17} aria-hidden="true" />
              WhatsApp Drawing
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-transparent px-5 text-sm font-bold uppercase text-[#c84516] transition hover:bg-white"
            >
              <Upload size={17} aria-hidden="true" />
              Request Quote
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[#d9dee5] bg-[#d9dee5] sm:grid-cols-4">
            {proofPoints.map((point) => (
              <div key={point} className="bg-white px-4 py-4">
                <dt className="sr-only">Manufacturing capability</dt>
                <dd className="text-sm font-semibold text-[#252b33]">{point}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_0.56fr] lg:gap-4">
          <div className="relative min-h-[360px] overflow-hidden rounded-md border border-[#d3d9e1] bg-white shadow-sm sm:min-h-[540px]">
            <Image
              src="/images/hero-floor.png"
              alt="Prema Engineering Works machine shop floor for CNC machining and fabrication"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-[#111317]/86 p-4 text-white backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase text-[#ffb399]">
                Baddi, Himachal Pradesh
              </p>
              <p className="mt-1 text-sm text-[#e8edf2]">
                Custom parts on drawing, sample, or reverse-engineered requirement.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 lg:gap-4">
            <div className="relative min-h-40 overflow-hidden rounded-md border border-[#d3d9e1] bg-white">
              <Image
                src="/images/starwheel.png"
                alt="Bottle line star wheel and change part manufactured by Prema Engineering Works"
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover"
              />
            </div>
            <div className="relative min-h-40 overflow-hidden rounded-md border border-[#d3d9e1] bg-white">
              <Image
                src="/images/splined-shaft.png"
                alt="Precision splined shaft machined by Prema Engineering Works"
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
