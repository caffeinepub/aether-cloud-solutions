import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

export function CTASection() {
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
      { threshold: 0.15 },
    );

    const el = sectionRef.current;
    if (!el) return;
    const targets = el.querySelectorAll(".reveal");
    for (const t of targets) observer.observe(t);
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.28 0.15 265) 0%, oklch(0.40 0.20 258) 50%, oklch(0.52 0.22 252) 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.08] -translate-y-1/2 translate-x-1/4"
          style={{
            background: "radial-gradient(circle, white, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-[0.06] translate-y-1/2 -translate-x-1/4"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 210), transparent 70%)",
          }}
        />
      </div>

      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative"
        ref={sectionRef}
      >
        <div className="reveal">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/75 text-xs font-bold tracking-widest uppercase mb-6 border border-white/15">
            Get Started Today
          </span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-white leading-tight mb-6 reveal reveal-delay-1">
          Transform Your Technology Infrastructure{" "}
          <span
            className="text-transparent"
            style={{
              background: "linear-gradient(135deg, #7CB9FF, #64F4FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            with Aether Cloud Solutions
          </span>
        </h2>

        <p className="text-white/65 text-base sm:text-lg max-w-2xl mx-auto mb-10 reveal reveal-delay-2">
          Partner with us to modernize your IT, secure your operations, and
          accelerate growth. Let's build your digital future together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal reveal-delay-3">
          <Button
            data-ocid="cta.primary_button"
            onClick={scrollToContact}
            className="w-full sm:w-auto px-10 py-4 h-auto rounded-xl font-bold text-base bg-white text-primary hover:bg-white/90 shadow-blue-lg transition-all duration-200"
          >
            Get Free Consultation
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <a
            href="tel:+919665052171"
            className="w-full sm:w-auto px-10 py-4 rounded-xl font-semibold text-base border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/60 transition-all duration-200 text-center"
          >
            Call +91 9665052171
          </a>
        </div>
      </div>
    </section>
  );
}
