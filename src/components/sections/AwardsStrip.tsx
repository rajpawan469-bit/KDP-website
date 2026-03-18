const recognitions = [
  "EIMA Best Event Agency 2024",
  "8+ Years of Excellence",
  "500+ Events Delivered",
  "4 Nations · India · UAE · Thailand · Canada",
  "100+ Corporate Clients",
  "ISO 9001 Certified Processes",
];

export function AwardsStrip() {
  return (
    <section className="bg-bg-dark border-y border-white/10 py-6 overflow-hidden">
      <div className="container-wide flex flex-wrap items-center justify-center gap-0 divide-x divide-white/15">
        {recognitions.map((item) => (
          <span
            key={item}
            className="font-mono-accent text-[11px] text-white/40 uppercase tracking-[0.15em] px-5 py-1 whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
