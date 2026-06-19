const industries = [
  ["Packaging", "Change parts, feed screws, guides, tooling, rollers, and line modification work."],
  ["Beverage", "Bottle handling parts, star wheels, wear blocks, shafts, and emergency machine repairs."],
  ["Pharmaceutical", "Clean, accurate tooling components, guards, fixtures, and machine rebuild support."],
  ["FMCG", "High-speed production line parts, custom fasteners, brackets, and short-run job work."],
  ["OEM Machinery", "Batch parts made to drawing with repeatable fitment and practical shop-floor feedback."],
  ["Industrial Automation", "Assemblies, mounts, frames, shafts, housings, and custom plant machinery parts."],
];

export default function IndustriesWeServe() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-[#111317] px-4 py-16 text-white sm:px-6 md:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1420px]">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-[#ff8a5c]">Industries served</p>
            <h2 id="industries-heading" className="mt-3 text-4xl font-black md:text-6xl">
              Built for running factories.
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-[#c9d2dc]">
            Most inquiries come from teams that need a machine running, a part replaced,
            or an OEM batch made correctly. The website should make that obvious.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-3">
          {industries.map(([name, description]) => (
            <article key={name} className="bg-[#171a1f] p-6 md:p-8">
              <h3 className="text-xl font-black text-white">{name}</h3>
              <p className="mt-3 text-sm leading-7 text-[#c9d2dc]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
