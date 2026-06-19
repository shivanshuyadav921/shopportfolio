import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const links = [
  { label: "Components", href: "#components" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Request Quote", href: "#contact" },
];

const services = [
  "CNC machining",
  "CNC turning",
  "Fabrication",
  "Sheet metal job work",
  "Reverse engineering",
  "Bottle change parts",
  "Gear and shaft repair",
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111317] text-white">
      <div className="mx-auto grid max-w-[1420px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <p className="text-xl font-black uppercase">PREMA ENGINEERING WORKS</p>
          <p className="mt-4 text-sm leading-7 text-[#c9d2dc]">
            Precision machining, fabrication, repair, and custom manufacturing for
            industrial production teams in and around the Baddi industrial belt.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-bold uppercase text-[#ff8a5c]">Navigation</h2>
          <ul className="mt-4 grid gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-[#c9d2dc] transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase text-[#ff8a5c]">Services</h2>
          <ul className="mt-4 grid gap-3">
            {services.map((service) => (
              <li key={service} className="text-sm text-[#c9d2dc]">
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase text-[#ff8a5c]">Contact</h2>
          <ul className="mt-4 grid gap-4 text-sm text-[#c9d2dc]">
            <li>
              <a href="tel:+919318988252" className="flex gap-3 transition hover:text-white">
                <Phone size={16} className="mt-0.5 shrink-0 text-[#ff8a5c]" aria-hidden="true" />
                +91 93189 88252
              </a>
            </li>
            <li>
              <a href="mailto:shivanshuy921@gmail.com" className="flex gap-3 transition hover:text-white">
                <Mail size={16} className="mt-0.5 shrink-0 text-[#ff8a5c]" aria-hidden="true" />
                <span className="break-all">shivanshuy921@gmail.com</span>
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#ff8a5c]" aria-hidden="true" />
              Pinjore-Swarghat Road, Maluk Majara, Baddi, HP 174101
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="mt-0.5 shrink-0 text-[#ff8a5c]" aria-hidden="true" />
              Open daily, 9:00 AM to 9:00 PM
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1420px] flex-col gap-2 text-xs text-[#8f9bab] sm:flex-row sm:justify-between">
          <span>Copyright {new Date().getFullYear()} Prema Engineering Works.</span>
          <span>Precision manufacturing for custom industrial components.</span>
        </div>
      </div>
    </footer>
  );
}
