import { Cog, HeartPulse, Rocket, ShoppingBag, Truck } from "lucide-react";
import { useEffect, useRef } from "react";

const industries = [
  {
    icon: Cog,
    name: "Manufacturing",
    description:
      "Smart factory automation and industrial IoT solutions for operational excellence.",
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    description:
      "Secure, compliant digital health platforms and patient data management.",
  },
  {
    icon: ShoppingBag,
    name: "Retail",
    description:
      "Omnichannel retail technology, POS systems, and e-commerce infrastructure.",
  },
  {
    icon: Truck,
    name: "Logistics",
    description:
      "Supply chain optimization, fleet tracking, and warehouse management systems.",
  },
  {
    icon: Rocket,
    name: "Startups & SMEs",
    description:
      "Agile technology stacks, MVP development, and scalable cloud architectures.",
  },
];

export function IndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1 },
    );

    const el = sectionRef.current;
    if (!el) return;
    const targets = el.querySelectorAll(".reveal");
    for (const t of targets) observer.observe(t);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="industries" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            Industries
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-foreground leading-tight">
            Industries We <span className="gradient-text">Serve</span>
          </h2>
          <p className="mt-4 text-foreground/60 text-base sm:text-lg max-w-2xl mx-auto">
            Deep domain expertise across key verticals, delivering tailored
            solutions for every sector.
          </p>
        </div>

        {/* Industry Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.name}
                data-ocid={`industries.item.${i + 1}`}
                className={`reveal reveal-delay-${i + 1} group text-center`}
              >
                <div className="glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300">
                  {/* Icon circle */}
                  <div
                    className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.93 0.06 255), oklch(0.88 0.10 255))",
                    }}
                  >
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  <h3 className="font-display text-sm font-bold text-foreground leading-tight">
                    {industry.name}
                  </h3>
                </div>

                {/* Description shown on hover for larger screens */}
                <p className="mt-3 text-foreground/55 text-xs leading-relaxed hidden lg:block">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
