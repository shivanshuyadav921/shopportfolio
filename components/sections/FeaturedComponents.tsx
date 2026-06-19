import Image from "next/image";

const components = [
  {
    id: "01",
    name: "Bottle Change Parts",
    image: "/images/starwheel.png",
    application: "Bottling and packaging lines",
    details: ["Star wheels", "Timing scrolls", "Guide profiles", "Format change tooling"],
  },
  {
    id: "02",
    name: "Nylon Feed Screws",
    image: "/images/nylon-feed-screw.png",
    application: "FMCG intake and transfer systems",
    details: ["Custom pitch", "Machined nylon", "Line timing", "Low-friction movement"],
  },
  {
    id: "03",
    name: "Splined Shafts",
    image: "/images/splined-shaft.png",
    application: "Power transmission and machine rebuilds",
    details: ["Bearing journals", "Keyways", "Repair and rebuild", "Drawing-based production"],
  },
  {
    id: "04",
    name: "Custom Fasteners",
    image: "/images/custom-fastener.png",
    application: "Fixtures, machine frames, and assemblies",
    details: ["T-bolts", "Lock pins", "Shoulder bolts", "Sample-based machining"],
  },
];

export default function FeaturedComponents() {
  return (
    <section
      id="components"
      aria-labelledby="components-heading"
      className="bg-[#f4f6f8] px-4 py-16 sm:px-6 md:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1420px]">
        <div className="grid gap-6 border-b border-[#cdd5df] pb-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-[#c84516]">Featured components</p>
            <h2 id="components-heading" className="mt-3 text-4xl font-black text-[#111317] md:text-6xl">
              Proof you can inspect.
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-[#3c4652] lg:justify-self-end">
            The component is the proof. These are the kinds of parts procurement teams,
            maintenance heads, and OEM builders ask us to manufacture, repair, or reverse
            engineer from drawings and samples.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {components.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-md border border-[#d3d9e1] bg-white shadow-sm"
            >
              <div className="relative min-h-[340px] border-b border-[#d3d9e1] bg-[#e8edf2] sm:min-h-[460px]">
                <Image
                  src={item.image}
                  alt={`${item.name} manufactured by Prema Engineering Works for ${item.application}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid gap-6 p-5 md:grid-cols-[0.7fr_1fr] md:p-7">
                <div>
                  <p className="text-sm font-black text-[#c84516]">{item.id}</p>
                  <h3 className="mt-2 text-2xl font-black text-[#111317]">{item.name}</h3>
                  <p className="mt-3 text-sm font-semibold text-[#586472]">{item.application}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#6b7684]">Common requests</p>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="rounded-sm border border-[#e1e6ec] bg-[#f8fafc] px-3 py-2 text-sm font-semibold text-[#323b46]"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
