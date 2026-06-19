import { ClipboardCheck, PackageCheck, Send, Wrench } from "lucide-react";

const steps = [
  {
    label: "Send drawing or sample",
    text: "Share a PDF, CAD file, photo, dimensions, or a physical worn part.",
    icon: Send,
  },
  {
    label: "Review material and fitment",
    text: "We confirm material grade, quantity, tolerances, mating parts, and delivery priority.",
    icon: ClipboardCheck,
  },
  {
    label: "Machine, fabricate, or rebuild",
    text: "The job moves through the correct bay: turning, machining, sheet metal, welding, or repair.",
    icon: Wrench,
  },
  {
    label: "Inspect and dispatch",
    text: "Finished parts are checked against the drawing, sample, or functional requirement before release.",
    icon: PackageCheck,
  },
];

export default function ManufacturingJourney() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white px-4 py-16 sm:px-6 md:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1420px]">
        <div className="grid gap-6 border-b border-[#d6dde5] pb-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-[#c84516]">RFQ process</p>
            <h2 id="process-heading" className="mt-3 text-4xl font-black text-[#111317] md:text-6xl">
              From part problem to finished job.
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-[#3c4652]">
            The workflow is simple for plant teams: send the requirement, get a practical
            review, manufacture the part, then inspect and deliver.
          </p>
        </div>

        <div className="grid border-b border-[#d6dde5] md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                key={step.label}
                className="border-t border-[#d6dde5] py-8 md:border-r md:px-6 xl:first:pl-0 xl:last:border-r-0 xl:last:pr-0"
              >
                <div className="flex items-center gap-4">
                  <span className="text-sm font-black text-[#c84516]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon size={22} className="text-[#15548a]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-black text-[#111317]">{step.label}</h3>
                <p className="mt-3 text-sm leading-7 text-[#4d5967]">{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
