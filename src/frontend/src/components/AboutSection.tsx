import { Lightbulb, ShieldCheck, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";

const pillars = [
  {
    icon: Lightbulb,
    title: "Innovation Driven Technology",
    description:
      "We leverage cutting-edge technologies to build future-ready solutions that keep your business ahead of the curve.",
    gradient: "from-blue-50 to-indigo-50",
    iconBg: "from-blue-100 to-indigo-100",
    iconColor: "text-primary",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Grade Security",
    description:
      "Your data and infrastructure protected by industry-best security practices, compliance frameworks, and proactive threat monitoring.",
    gradient: "from-cyan-50 to-blue-50",
    iconBg: "from-cyan-100 to-blue-100",
    iconColor: "text-secondary",
  },
  {
    icon: TrendingUp,
    title: "Scalable Digital Transformation",
    description:
      "End-to-end transformation strategies tailored to your growth — from modernization to AI-powered automation.",
    gradient: "from-indigo-50 to-blue-50",
    iconBg: "from-indigo-100 to-blue-100",
    iconColor: "text-primary",
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12 },
    );

    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(".reveal");
    for (const t of targets) observer.observe(t);

    return () => observer.disconnect();
  }, []);

  return ref;
}

export function AboutSection() {
  const sectionRef = useReveal();

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Text */}
          <div>
            <div className="reveal">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-bold tracking-widest uppercase mb-4">
                About Us
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-foreground leading-tight mb-6 reveal reveal-delay-1">
              About{" "}
              <span className="gradient-text">Aether Cloud Solutions</span>
            </h2>
            <p className="text-foreground/65 text-base sm:text-lg leading-relaxed mb-6 reveal reveal-delay-2">
              Aether Cloud Solutions Pvt. Ltd. is a trusted technology partner
              delivering integrated IT infrastructure, cloud services,
              cybersecurity, software engineering, and AI automation solutions
              to enterprises worldwide.
            </p>
            <p className="text-foreground/65 text-base leading-relaxed reveal reveal-delay-3">
              We help businesses scale confidently, operate securely, and
              transform digitally. With a team of certified engineers and domain
              experts, we provide end-to-end technology consulting backed by
              enterprise-grade reliability.
            </p>

            {/* Key metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 reveal reveal-delay-4">
              {[
                { value: "10+", label: "Years of Experience" },
                { value: "500+", label: "Projects Delivered" },
                { value: "50+", label: "Expert Engineers" },
                { value: "15+", label: "Countries Served" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="p-4 rounded-xl bg-gradient-to-br from-blue-50/80 to-indigo-50/60 border border-primary/10"
                >
                  <p className="font-display text-2xl font-bold gradient-text">
                    {m.value}
                  </p>
                  <p className="text-foreground/55 text-sm mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual element */}
          <div className="reveal reveal-delay-2 hidden lg:block">
            <div className="relative">
              <div
                className="w-full aspect-square rounded-3xl overflow-hidden shadow-blue-lg"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.22 0.12 265) 0%, oklch(0.35 0.18 260) 50%, oklch(0.55 0.22 255) 100%)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-12">
                    {/* Abstract tech graphic */}
                    <svg
                      viewBox="0 0 300 300"
                      className="w-64 h-64 mx-auto opacity-80"
                      fill="none"
                      aria-label="Cloud technology network diagram"
                      role="img"
                    >
                      {/* Cloud shape */}
                      <circle
                        cx="150"
                        cy="120"
                        r="45"
                        fill="rgba(255,255,255,0.12)"
                      />
                      <circle
                        cx="110"
                        cy="135"
                        r="32"
                        fill="rgba(255,255,255,0.10)"
                      />
                      <circle
                        cx="190"
                        cy="135"
                        r="32"
                        fill="rgba(255,255,255,0.10)"
                      />
                      {/* Connections */}
                      <line
                        x1="150"
                        y1="165"
                        x2="80"
                        y2="220"
                        stroke="rgba(120,180,255,0.6)"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                      <line
                        x1="150"
                        y1="165"
                        x2="150"
                        y2="225"
                        stroke="rgba(120,180,255,0.6)"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                      <line
                        x1="150"
                        y1="165"
                        x2="220"
                        y2="220"
                        stroke="rgba(120,180,255,0.6)"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                      {/* Nodes */}
                      <circle
                        cx="80"
                        cy="220"
                        r="12"
                        fill="rgba(100,244,255,0.3)"
                        stroke="rgba(100,244,255,0.7)"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="150"
                        cy="225"
                        r="12"
                        fill="rgba(100,244,255,0.3)"
                        stroke="rgba(100,244,255,0.7)"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="220"
                        cy="220"
                        r="12"
                        fill="rgba(100,244,255,0.3)"
                        stroke="rgba(100,244,255,0.7)"
                        strokeWidth="1.5"
                      />
                      {/* Rings */}
                      <circle
                        cx="150"
                        cy="120"
                        r="60"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                        fill="none"
                      />
                      <circle
                        cx="150"
                        cy="120"
                        r="80"
                        stroke="rgba(255,255,255,0.07)"
                        strokeWidth="1"
                        fill="none"
                      />
                    </svg>
                    <p className="font-display text-xl font-bold mt-2 text-white/90">
                      Cloud-Native Expertise
                    </p>
                    <p className="text-white/55 text-sm mt-1">
                      Delivering enterprise-grade solutions
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating accent cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-blue-md px-4 py-3 border border-primary/10">
                <p className="font-display text-lg font-bold text-primary">
                  ISO Certified
                </p>
                <p className="text-foreground/50 text-xs">
                  Enterprise Security
                </p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-blue-md px-4 py-3 border border-primary/10">
                <p className="font-display text-lg font-bold gradient-text">
                  24/7 Support
                </p>
                <p className="text-foreground/50 text-xs">Always Online</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`reveal reveal-delay-${i + 1} glass-card rounded-2xl p-7 bg-gradient-to-br ${pillar.gradient}`}
              >
                <div
                  className={`icon-circle bg-gradient-to-br ${pillar.iconBg} mb-5`}
                >
                  <Icon className={`w-6 h-6 ${pillar.iconColor}`} />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-3">
                  {pillar.title}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
