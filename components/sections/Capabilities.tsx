import { Cog, Factory, Hammer, RefreshCw, Ruler, Wrench } from "lucide-react";

const capabilities = [
  {
    title: "CNC Turning",
    icon: Cog,
    body: "Shafts, bushes, pins, sleeves, rollers, spindles, and turned parts in MS, SS, EN8, brass, nylon, and engineering plastics.",
  },
  {
    title: "CNC Machining",
    icon: Ruler,
    body: "Drawing-based machining for custom machine components, mounting blocks, housings, plates, profiles, and fitment-critical parts.",
  },
  {
    title: "Fabrication",
    icon: Hammer,
    body: "Machine frames, brackets, guards, support structures, repair jobs, and welded assemblies for production equipment.",
  },
  {
    title: "Sheet Metal Job Work",
    icon: Factory,
    body: "Cutting, bending, punching, panel work, guards, covers, channels, and industrial enclosures for plant requirements.",
  },
  {
    title: "Reverse Engineering",
    icon: RefreshCw,
    body: "Bring a broken sample, worn part, or incomplete drawing. We measure, reproduce, and improve replacement components.",
  },
  {
    title: "Repair and Rebuild",
    icon: Wrench,
    body: "Shaft repairs, gear repair, bore rebuilding, urgent line-down components, and production machinery maintenance support.",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="bg-white px-4 py-16 sm:px-6 md:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1420px]">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-bold uppercase text-[#c84516]">Capabilities</p>
            <h2 id="capabilities-heading" className="mt-3 text-4xl font-black text-[#111317] md:text-6xl">
              What the shop can do.
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-[#3c4652]">
            Clear manufacturing capability matters more than buzzwords. PREMA supports
            production plants and OEMs with practical machining, fabrication, repair, and
            custom job work.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-[#d6dde5] bg-[#d6dde5] md:grid-cols-2 xl:grid-cols-3">
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <article key={capability.title} className="bg-white p-6 md:p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#e8f0f8] text-[#15548a]">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-black text-[#111317]">{capability.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#4d5967]">{capability.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
