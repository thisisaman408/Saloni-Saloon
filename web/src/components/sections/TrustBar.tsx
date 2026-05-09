import { Reveal } from "@/components/animations/Reveal";

const ITEMS = [
  { stat: "4.9★", label: "1,106 Google reviews" },
  { stat: "10 yrs", label: "in Saket" },
  { stat: "L'Oréal", label: "Professional partner" },
  { stat: "7 days", label: "10am – 8pm" },
];

export function TrustBar() {
  return (
    <section className="relative bg-cream-warm border-y border-wine/8">
      <div className="container-x py-8 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {ITEMS.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.08} className="text-center">
            <p className="font-display text-2xl md:text-3xl text-wine font-semibold">
              {it.stat}
            </p>
            <p className="text-xs md:text-sm text-mute mt-1 tracking-wide">
              {it.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
