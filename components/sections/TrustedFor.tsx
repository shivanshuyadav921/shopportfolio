const services = [
  "CNC machining",
  "CNC turning",
  "Fabrication",
  "Sheet metal job work",
  "Bottle change parts",
  "Gear manufacturing",
  "Shaft repair",
  "Reverse engineering",
  "Custom machine components",
];

export default function TrustedFor() {
  return (
    <section aria-label="Core manufacturing services" className="border-y border-[#d7dde4] bg-white">
      <div className="mx-auto flex max-w-[1420px] flex-col gap-3 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:px-10">
        <p className="text-sm font-bold uppercase text-[#c84516] lg:w-44">Manufacturing for</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {services.map((item) => (
            <span key={item} className="text-sm font-semibold text-[#323b46]">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
