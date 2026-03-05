import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

function HeroParticles() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7CB9FF" stopOpacity="1" />
          <stop offset="100%" stopColor="#7CB9FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Animated connection lines */}
      <line
        x1="10%"
        y1="20%"
        x2="35%"
        y2="45%"
        stroke="#5B9BFF"
        strokeWidth="1"
        className="hero-line"
        opacity="0.6"
      />
      <line
        x1="35%"
        y1="45%"
        x2="60%"
        y2="30%"
        stroke="#5B9BFF"
        strokeWidth="1"
        className="hero-line"
        style={{ animationDelay: "0.5s" }}
        opacity="0.6"
      />
      <line
        x1="60%"
        y1="30%"
        x2="85%"
        y2="55%"
        stroke="#5B9BFF"
        strokeWidth="1"
        className="hero-line"
        style={{ animationDelay: "1s" }}
        opacity="0.6"
      />
      <line
        x1="20%"
        y1="70%"
        x2="50%"
        y2="60%"
        stroke="#4CAEFF"
        strokeWidth="1"
        className="hero-line"
        style={{ animationDelay: "1.5s" }}
        opacity="0.5"
      />
      <line
        x1="50%"
        y1="60%"
        x2="78%"
        y2="75%"
        stroke="#4CAEFF"
        strokeWidth="1"
        className="hero-line"
        style={{ animationDelay: "2s" }}
        opacity="0.5"
      />
      <line
        x1="5%"
        y1="50%"
        x2="20%"
        y2="70%"
        stroke="#3B8BFF"
        strokeWidth="1"
        className="hero-line"
        style={{ animationDelay: "0.8s" }}
        opacity="0.4"
      />
      <line
        x1="85%"
        y1="20%"
        x2="95%"
        y2="40%"
        stroke="#5B9BFF"
        strokeWidth="1"
        className="hero-line"
        style={{ animationDelay: "1.2s" }}
        opacity="0.4"
      />

      {/* Node dots */}
      {[
        [10, 20],
        [35, 45],
        [60, 30],
        [85, 55],
        [20, 70],
        [50, 60],
        [78, 75],
        [5, 50],
        [85, 20],
        [95, 40],
        [15, 85],
        [65, 80],
        [45, 15],
        [70, 10],
      ].map(([cx, cy], i) => (
        <circle
          key={`node-${cx}-${cy}`}
          cx={`${cx}%`}
          cy={`${cy}%`}
          r="3"
          fill="#7CB9FF"
          opacity="0.7"
          style={{
            animation: `float ${2.5 + (i % 3) * 0.7}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}

      {/* Larger glow nodes */}
      {[
        [35, 45],
        [60, 30],
        [50, 60],
      ].map(([cx, cy]) => (
        <circle
          key={`glow-${cx}-${cy}`}
          cx={`${cx}%`}
          cy={`${cy}%`}
          r="6"
          fill="url(#node-glow)"
          opacity="0.5"
        />
      ))}
    </svg>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-tech-bg.dim_1600x900.jpg')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />

      {/* Particles */}
      <HeroParticles />

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(120,180,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(120,180,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/80 text-xs font-semibold tracking-widest uppercase mb-8 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Enterprise Technology Partner
        </div>

        {/* Headline */}
        <h1
          className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[3.8rem] font-bold text-white leading-tight tracking-tight mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Scalable IT Infrastructure,{" "}
          <span
            className="text-transparent"
            style={{
              background:
                "linear-gradient(135deg, #7CB9FF 0%, #4CAEFF 50%, #64F4FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Cloud & AI Solutions
          </span>{" "}
          for Modern Businesses
        </h1>

        {/* Subheadline */}
        <p
          className="text-lg sm:text-xl font-medium tracking-[0.18em] text-white/75 mb-10 uppercase animate-fade-in-up"
          style={{ animationDelay: "0.35s" }}
        >
          Technology.&nbsp;&nbsp;Talent.&nbsp;&nbsp;Transformation.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}
        >
          <Button
            data-ocid="hero.primary_button"
            onClick={() => scrollToSection("#contact")}
            className="w-full sm:w-auto px-8 py-3.5 h-auto rounded-xl font-semibold text-base shadow-blue-lg transition-all duration-200"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.35 0.18 260), oklch(0.55 0.22 255))",
              color: "white",
            }}
          >
            Request Consultation
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>

          <Button
            data-ocid="hero.secondary_button"
            variant="outline"
            onClick={() => scrollToSection("#services")}
            className="w-full sm:w-auto px-8 py-3.5 h-auto rounded-xl font-semibold text-base bg-transparent border-2 border-white/50 text-white hover:bg-white/10 hover:border-white/80 transition-all duration-200"
          >
            Explore Our Services
          </Button>
        </div>

        {/* Stats */}
        <div
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto animate-fade-in-up"
          style={{ animationDelay: "0.65s" }}
        >
          {[
            { value: "200+", label: "Enterprise Clients" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "24/7", label: "Expert Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-2xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-white/55 text-xs mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
}
