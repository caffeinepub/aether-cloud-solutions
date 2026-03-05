import { Headset, Layers, Lock, Sliders, Users } from "lucide-react";
import { useEffect, useRef } from "react";

const strengths = [
  {
    icon: Layers,
    title: "Integrated Technology Solutions",
    description:
      "One partner for infrastructure, cloud, security, software, and AI — seamlessly unified.",
  },
  {
    icon: Users,
    title: "Experienced IT Professionals",
    description:
      "A team of certified engineers and domain experts bringing deep technical knowledge to every project.",
  },
  {
    icon: Lock,
    title: "Enterprise-Grade Security",
    description:
      "Security is built into every solution we deliver, not added as an afterthought.",
  },
  {
    icon: Sliders,
    title: "Flexible Engagement Models",
    description:
      "Project-based, retainer, or dedicated team options designed to fit your business needs.",
  },
  {
    icon: Headset,
    title: "Dedicated Technical Support",
    description:
      "Responsive support and SLA-backed service delivery ensuring your operations never stop.",
  },
];

export function WhyUsSection() {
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
    <section
      id="why-us"
      className="py-24 lg:py-32 bg-brand-gradient relative overflow-hidden"
    >
      {/* Background geometric decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 210), transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.22 255), transparent 70%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"
        ref={sectionRef}
      >
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold tracking-widest uppercase mb-4 border border-white/15">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight">
            Why Choose{" "}
            <span
              className="text-transparent"
              style={{
                background: "linear-gradient(135deg, #7CB9FF, #64F4FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Aether Cloud Solutions
            </span>
          </h2>
          <p className="mt-4 text-white/55 text-base sm:text-lg max-w-2xl mx-auto">
            Built for enterprise demands — reliable, secure, and always
            delivering value.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {strengths.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-ocid={`why.item.${i + 1}`}
                className={`why-card rounded-2xl p-7 reveal reveal-delay-${(i % 3) + 1}`}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 flex-shrink-0"
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}
                >
                  <Icon className="w-5 h-5 text-white/85" />
                </div>

                <h3 className="font-display text-base font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
