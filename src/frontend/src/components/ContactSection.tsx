import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const serviceOptions = [
  "IT Infrastructure & Staffing Support",
  "Cloud Services",
  "Cybersecurity & Compliance",
  "Software & Application Development",
  "AI & Automation Solutions",
];

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
}

const emptyForm: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  serviceRequired: "",
  message: "",
};

export function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
      { threshold: 0.08 },
    );

    const el = sectionRef.current;
    if (!el) return;
    const targets = el.querySelectorAll(".reveal");
    for (const t of targets) observer.observe(t);
    return () => observer.disconnect();
  }, []);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.serviceRequired ||
      !form.message
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      if (actor) {
        await actor.submitContactForm(
          form.name,
          form.company,
          form.email,
          form.phone,
          form.serviceRequired,
          form.message,
        );
      }
      setSuccess(true);
      setForm(emptyForm);
    } catch (_err) {
      setError(
        "Something went wrong. Please try again or contact us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.012 255) 0%, oklch(0.99 0.003 255) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            Contact Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-foreground leading-tight">
            Let's Start a <span className="gradient-text">Conversation</span>
          </h2>
          <p className="mt-4 text-foreground/60 text-base sm:text-lg max-w-2xl mx-auto">
            Tell us about your technology challenges and we'll respond within
            one business day.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-3 reveal reveal-delay-1">
            <div className="glass-card rounded-2xl p-8 bg-white">
              {success ? (
                <div
                  data-ocid="contact.success_state"
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.93 0.06 255), oklch(0.88 0.10 255))",
                    }}
                  >
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-foreground/60 text-base max-w-sm">
                    Thank you for reaching out. Our team will get back to you
                    within one business day.
                  </p>
                  <Button
                    onClick={() => setSuccess(false)}
                    variant="outline"
                    className="mt-6 border-primary/30 text-primary hover:bg-primary/5"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="text-sm font-semibold text-foreground/80"
                      >
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        data-ocid="contact.input"
                        type="text"
                        placeholder="John Smith"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                        className="contact-input h-11 rounded-xl border-border/60 bg-background/80 focus-visible:ring-primary/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="company"
                        className="text-sm font-semibold text-foreground/80"
                      >
                        Company
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        placeholder="Acme Corp"
                        value={form.company}
                        onChange={(e) =>
                          handleChange("company", e.target.value)
                        }
                        className="contact-input h-11 rounded-xl border-border/60 bg-background/80 focus-visible:ring-primary/30"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-sm font-semibold text-foreground/80"
                      >
                        Email Address{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                        className="contact-input h-11 rounded-xl border-border/60 bg-background/80 focus-visible:ring-primary/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="phone"
                        className="text-sm font-semibold text-foreground/80"
                      >
                        Phone Number <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 9665052171"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        required
                        className="contact-input h-11 rounded-xl border-border/60 bg-background/80 focus-visible:ring-primary/30"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="service"
                      className="text-sm font-semibold text-foreground/80"
                    >
                      Service Required{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={form.serviceRequired}
                      onValueChange={(val) =>
                        handleChange("serviceRequired", val)
                      }
                    >
                      <SelectTrigger
                        data-ocid="contact.select"
                        id="service"
                        className="h-11 rounded-xl border-border/60 bg-background/80 focus:ring-primary/30"
                      >
                        <SelectValue placeholder="Select a service..." />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {serviceOptions.map((opt) => (
                          <SelectItem
                            key={opt}
                            value={opt}
                            className="rounded-lg"
                          >
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-sm font-semibold text-foreground/80"
                    >
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      data-ocid="contact.textarea"
                      placeholder="Tell us about your technology needs and challenges..."
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                      rows={5}
                      className="contact-input rounded-xl border-border/60 bg-background/80 focus-visible:ring-primary/30 resize-none"
                    />
                  </div>

                  {error && (
                    <div className="px-4 py-3 rounded-xl bg-destructive/8 border border-destructive/20 text-destructive text-sm">
                      {error}
                    </div>
                  )}

                  <Button
                    data-ocid="contact.submit_button"
                    type="submit"
                    disabled={submitting}
                    className="w-full h-12 rounded-xl font-bold text-base shadow-blue-md transition-all duration-200"
                    style={{
                      background: submitting
                        ? undefined
                        : "linear-gradient(135deg, oklch(0.35 0.18 260), oklch(0.55 0.22 255))",
                      color: "white",
                    }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2 reveal reveal-delay-2 space-y-5">
            {/* Contact info card */}
            <div className="glass-card rounded-2xl p-7 bg-white">
              <h3 className="font-display text-lg font-bold text-foreground mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">
                <a
                  href="mailto:Sales@aethercldsolutions.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="icon-circle flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-100">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground/50 text-xs font-semibold uppercase tracking-wide mb-0.5">
                      Email
                    </p>
                    <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm break-all">
                      Sales@aethercldsolutions.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919665052171"
                  className="flex items-start gap-4 group"
                >
                  <div className="icon-circle flex-shrink-0 bg-gradient-to-br from-cyan-100 to-blue-100">
                    <Phone className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-foreground/50 text-xs font-semibold uppercase tracking-wide mb-0.5">
                      Phone
                    </p>
                    <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">
                      +91 9665052171
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.aethercldsolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="icon-circle flex-shrink-0 bg-gradient-to-br from-indigo-100 to-blue-100">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground/50 text-xs font-semibold uppercase tracking-wide mb-0.5">
                      Website
                    </p>
                    <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm break-all">
                      www.aethercldsolutions.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="icon-circle flex-shrink-0 bg-gradient-to-br from-blue-100 to-cyan-100">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground/50 text-xs font-semibold uppercase tracking-wide mb-0.5">
                      Office Hours
                    </p>
                    <p className="font-medium text-foreground text-sm">
                      Mon – Fri: 9:00 AM – 7:00 PM IST
                    </p>
                    <p className="text-foreground/55 text-sm">
                      Sat: 10:00 AM – 4:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick response promise */}
            <div
              className="rounded-2xl p-6 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.28 0.15 265) 0%, oklch(0.45 0.20 258) 100%)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <p className="font-display font-bold text-white text-sm">
                  Quick Response Guarantee
                </p>
              </div>
              <p className="text-white/65 text-sm leading-relaxed">
                We respond to all inquiries within one business day. For urgent
                matters, call us directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
