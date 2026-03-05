import { BrainCircuit, Cloud, Code2, Server, Shield } from "lucide-react";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: Server,
    title: "IT Infrastructure & Staffing Support",
    subServices: [
      "Infrastructure setup and optimization",
      "Server, storage, and network configuration",
      "Data center management",
      "IT asset lifecycle management",
      "Monitoring and performance tuning",
      "Disaster recovery planning",
      "Cloud engineers & DevOps specialists",
      "Cybersecurity analysts & QA engineers",
    ],
    businessValue:
      "Reduced operational overhead and access to specialized expertise.",
    color: "from-blue-500/10 to-indigo-500/10",
    iconGrad: "from-blue-100 to-indigo-100",
    badgeBg: "from-blue-50 to-indigo-50",
    dotColor: "bg-primary",
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    subServices: [
      "Infrastructure assessment & lift-and-shift migrations",
      "Cloud-native deployments",
      "AWS solutions & Microsoft Azure architecture",
      "Hybrid cloud integration & multi-cloud strategy",
      "24/7 monitoring & patch management",
      "Backup and disaster recovery",
      "Secure virtual hosting with data encryption",
    ],
    businessValue:
      "Scalable infrastructure with optimized costs and high security.",
    color: "from-cyan-500/10 to-blue-500/10",
    iconGrad: "from-cyan-100 to-blue-100",
    badgeBg: "from-cyan-50 to-blue-50",
    dotColor: "bg-secondary",
  },
  {
    icon: Shield,
    title: "Cybersecurity & Compliance",
    subServices: [
      "Firewall configuration & intrusion detection",
      "Endpoint security & real-time threat monitoring",
      "Vulnerability assessments",
      "Identity and Access Management (IAM)",
      "Multi-factor authentication & role-based access",
      "ISO-aligned frameworks & GDPR readiness",
      "Risk assessment & audit documentation",
    ],
    businessValue: "Improved security posture and regulatory compliance.",
    color: "from-indigo-500/10 to-purple-500/10",
    iconGrad: "from-indigo-100 to-purple-100",
    badgeBg: "from-indigo-50 to-purple-50",
    dotColor: "bg-primary",
  },
  {
    icon: Code2,
    title: "Software & Application Development",
    subServices: [
      "Enterprise web applications & SaaS products",
      "Business automation, CRM and ERP systems",
      "API integrations",
      "Legacy system modernization",
      "Android, iOS and Progressive Web Apps",
      "DevOps and CI/CD pipelines",
    ],
    businessValue: "Improved efficiency and scalable digital platforms.",
    color: "from-blue-500/10 to-cyan-500/10",
    iconGrad: "from-blue-100 to-cyan-100",
    badgeBg: "from-blue-50 to-cyan-50",
    dotColor: "bg-secondary",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation Solutions",
    subServices: [
      "Customer support & WhatsApp chatbots",
      "Lead qualification bots with CRM integrations",
      "Workflow automation & Robotic Process Automation",
      "AI analytics dashboards & predictive insights",
      "Data visualization & real-time business monitoring",
    ],
    businessValue: "Reduced manual work and faster decision making.",
    color: "from-violet-500/10 to-blue-500/10",
    iconGrad: "from-violet-100 to-blue-100",
    badgeBg: "from-violet-50 to-blue-50",
    dotColor: "bg-primary",
  },
];

export function ServicesSection() {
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

  return (
    <section
      id="services"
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
            Our Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-foreground leading-tight">
            Comprehensive Technology{" "}
            <span className="gradient-text">Solutions</span>
          </h2>
          <p className="mt-4 text-foreground/60 text-base sm:text-lg max-w-2xl mx-auto">
            End-to-end IT services engineered for enterprise performance,
            security, and scalability.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isLast = i === services.length - 1;
            return (
              <div
                key={service.title}
                data-ocid={`services.card.${i + 1}`}
                className={`reveal reveal-delay-${(i % 3) + 1} glass-card rounded-2xl p-6 bg-gradient-to-br ${service.color} flex flex-col ${
                  isLast ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Icon */}
                <div
                  className={`icon-circle bg-gradient-to-br ${service.iconGrad} mb-5`}
                >
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold text-foreground mb-4 leading-snug">
                  {service.title}
                </h3>

                {/* Sub-services */}
                <ul className="flex-1 space-y-2 mb-6">
                  {service.subServices.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/65"
                    >
                      <span
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${service.dotColor}`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Business Value */}
                <div
                  className={`value-badge bg-gradient-to-r ${service.badgeBg}`}
                >
                  <p className="font-semibold text-primary/80 text-xs uppercase tracking-wide mb-0.5">
                    Business Value
                  </p>
                  <p className="text-foreground/70 text-xs leading-snug">
                    {service.businessValue}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
