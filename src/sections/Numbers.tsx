const stats = [
  ["160", "homes renovated or built"],
  ["94%", "delivered within budget"],
  ["14", "Victorian design awards"],
  ["8 wks", "average permit lodgement"],
];

export const Numbers = () => (
  <section data-section="02" aria-labelledby="numbers" className="bg-sand py-16 lg:py-20">
    <div className="wrap grid items-center gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,424fr)_minmax(0,872fr)]">
      <h2 id="numbers" className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.02em] lg:text-[32px] lg:leading-[38px]">
        Since 2012 we have quietly reworked 160 Melbourne homes.
      </h2>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:gap-x-6">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end gap-1.5 border-l border-ink/16 pl-4 lg:pl-6">
            <dt className="t-small text-stone">{label}</dt>
            <dd data-count className="font-display text-[40px] leading-none font-medium tracking-[-0.04em] lg:text-[48px]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
