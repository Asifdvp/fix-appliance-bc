import { MISSION } from "@/content/about";

export default function Mission() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-title"
      className="bg-ink px-5 py-12 sm:px-6 lg:px-8 lg:py-18"
      data-reveal
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:gap-12">
        <div className="flex max-w-230 flex-col gap-5 lg:gap-4">
          <h2 id="mission-title" className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase">
            Our mission
          </h2>
          <p className="text-2xl leading-7.75 font-extrabold tracking-[-0.5px] text-pretty text-white sm:text-[30px] sm:leading-10 lg:text-[34px] lg:leading-11.5 lg:font-bold lg:tracking-[-0.6px]">
            {MISSION.statement}
          </p>
        </div>
        <ol className="flex flex-col gap-5 lg:grid lg:grid-cols-3 lg:gap-10 lg:border-t lg:border-white/16 lg:pt-8">
          {MISSION.values.map(({ title, description }, i) => (
            <li
              key={title}
              className="flex flex-col gap-1.5 border-t border-ink-800 pt-5 lg:gap-2.5 lg:border-t-0 lg:pt-0"
            >
              <span aria-hidden="true" className="text-[13px] font-extrabold text-brand-300 lg:text-sm">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-extrabold text-white lg:text-xl lg:leading-6.5">{title}</h3>
              <p className="text-sm leading-5.25 text-pretty text-ink-300 lg:text-[15px] lg:leading-6">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
