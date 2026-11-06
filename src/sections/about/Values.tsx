import { VALUES, VALUES_INTRO } from "@/content/about";

/** Dark "What we stand for" band: heading, the company's promise and five numbered values. */
export default function Values() {
  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="bg-ink px-5 py-12 sm:px-6 lg:px-8 lg:py-18"
      data-reveal
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:gap-10">
        <div className="flex max-w-180 flex-col gap-3 lg:gap-2.5">
          <p className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase">{VALUES_INTRO.eyebrow}</p>
          <h2
            id="values-title"
            className="text-2xl leading-7.75 font-extrabold tracking-[-0.5px] text-white lg:text-4xl lg:leading-10.5 lg:tracking-[-0.9px]"
          >
            {VALUES_INTRO.title}
          </h2>
          <p className="text-[15px] leading-6 text-pretty text-ink-300 lg:mt-1.5 lg:text-base lg:leading-6.5">
            {VALUES_INTRO.statement}
          </p>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {VALUES.map(({ title, description }, i) => (
            <li key={title} className="flex flex-col gap-1.5 border-t border-ink-800 pt-5 lg:gap-2 lg:pt-5.5">
              <span aria-hidden="true" className="text-[13px] font-extrabold text-brand-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-extrabold text-white">{title}</h3>
              <p className="text-sm leading-5.25 text-pretty text-ink-300 lg:leading-5.5">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
