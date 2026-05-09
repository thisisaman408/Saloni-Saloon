import type { Metadata } from "next";
import { VisitCTA } from "@/components/sections/VisitCTA";
import { Reveal } from "@/components/animations/Reveal";
import { Train, Car, Clock as ClockIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Visit Saloni Studio — DDA Market, Block H, Saket",
  description:
    "Saloni Studio is at Shop 9 & 10, DDA Market, Block H, Saket, New Delhi 110017. Open 10am–8pm, 7 days. Walk-ins welcome. Easy parking, near Select Citywalk.",
  alternates: { canonical: "https://salonistudiosaket.com/visit" },
};

export default function VisitPage() {
  return (
    <>
      <section className="container-x pt-12 pb-8">
        <Reveal className="max-w-3xl">
          <p className="font-script text-2xl text-rose mb-3">visit us</p>
          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.05]">
            Find us in
            <br />
            <span className="text-wine">Block H, Saket.</span>
          </h1>
          <p className="text-mute mt-6 text-lg max-w-xl leading-relaxed">
            Two combined shopfronts in DDA Market. Easy auto/cab access, paid
            parking inside the market, 5 minutes from Select Citywalk and
            Saket metro.
          </p>
        </Reveal>
      </section>

      <VisitCTA />

      {/* Getting here */}
      <section className="container-x pb-24 md:pb-32">
        <Reveal className="max-w-2xl mb-12">
          <p className="font-script text-2xl text-rose mb-3">getting here</p>
          <h2 className="font-display text-3xl md:text-4xl text-ink">
            However you're coming.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Train,
              title: "By Metro",
              body: "Saket (Yellow Line) is a 6-min auto ride. Malviya Nagar (Yellow Line) is even closer at 3 min.",
            },
            {
              icon: Car,
              title: "By Car / Cab",
              body: "Paid parking inside DDA Market. Easy turn-in from Press Enclave Marg. Drop-off bay right outside Shop 9.",
            },
            {
              icon: ClockIcon,
              title: "Best times to visit",
              body: "Weekdays 11am–3pm have the shortest waits. Weekends and Sundays are busiest — book 2 days ahead.",
            },
          ].map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.1}
              className="p-8 bg-white rounded-[28px] ring-1 ring-wine/10 shadow-soft"
            >
              <div className="w-12 h-12 rounded-full bg-rose-soft text-wine flex items-center justify-center">
                <item.icon size={22} />
              </div>
              <h3 className="font-display text-2xl text-ink mt-5">
                {item.title}
              </h3>
              <p className="text-mute mt-3 leading-relaxed text-sm">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
