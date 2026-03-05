import { SiFacebook, SiLinkedin, SiX } from "react-icons/si";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "IT Infrastructure & Staffing", href: "#services" },
  { label: "Cloud Services", href: "#services" },
  { label: "Cybersecurity & Compliance", href: "#services" },
  { label: "Software Development", href: "#services" },
  { label: "AI & Automation", href: "#services" },
];

const handleNavClick = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer
      className="relative text-white"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.18 0.10 265) 0%, oklch(0.12 0.07 265) 100%)",
      }}
    >
      {/* Top border accent */}
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.35 0.18 260), oklch(0.55 0.22 255), oklch(0.75 0.18 210))",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <img
              src="/assets/uploads/Aether-White-2.png"
              alt="Aether Cloud Solutions"
              className="h-10 w-auto object-contain mb-5"
            />
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              Aether Cloud Solutions Pvt. Ltd. — a trusted technology partner
              delivering integrated IT, cloud, security, and AI solutions for
              enterprises worldwide.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-200"
              >
                <SiLinkedin className="w-4 h-4 text-white/75" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-200"
              >
                <SiX className="w-4 h-4 text-white/75" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-200"
              >
                <SiFacebook className="w-4 h-4 text-white/75" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-white/55 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/60 group-hover:bg-accent transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-white/55 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-secondary/60 group-hover:bg-accent transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-5">
              Contact Info
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-white/35 text-xs uppercase tracking-wide mb-1">
                  Email
                </p>
                <a
                  href="mailto:Sales@aethercldsolutions.com"
                  className="text-white/70 hover:text-white text-sm transition-colors duration-200 break-all"
                >
                  Sales@aethercldsolutions.com
                </a>
              </div>
              <div>
                <p className="text-white/35 text-xs uppercase tracking-wide mb-1">
                  Phone
                </p>
                <a
                  href="tel:+919665052171"
                  className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                >
                  +91 9665052171
                </a>
              </div>
              <div>
                <p className="text-white/35 text-xs uppercase tracking-wide mb-1">
                  Website
                </p>
                <a
                  href="https://www.aethercldsolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white text-sm transition-colors duration-200 break-all"
                >
                  www.aethercldsolutions.com
                </a>
              </div>
              <div>
                <p className="text-white/35 text-xs uppercase tracking-wide mb-1">
                  Hours
                </p>
                <p className="text-white/70 text-sm">
                  Mon – Fri: 9 AM – 7 PM IST
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {currentYear} Aether Cloud Solutions Pvt. Ltd. All rights
            reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
