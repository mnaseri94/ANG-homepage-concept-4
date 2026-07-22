import { Instagram, Linkedin } from "lucide-react";
import { navigation, resources } from "@/data/content";
import Marquee from "./Marquee";

export default function Footer() {
  return (
    <footer className="bg-ink text-bone/60">
      <Marquee items={["ANG", "Request Samples", "ANG", "Trade Enquiries"]} variant="dark" />

      <div className="max-w-content mx-auto px-6 md:px-10 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <span className="font-display text-3xl text-bone block mb-4">ANG</span>
          <p className="text-sm leading-relaxed max-w-xs mb-6">
            Decorative panel solutions for cabinetry, interiors and
            commercial joinery.
          </p>
          <div className="flex gap-3">
            <a href="#" aria-label="ANG on LinkedIn (link to be confirmed)" className="p-2 border border-bone/20 hover:border-bone/60 transition-colors">
              <Linkedin size={16} />
            </a>
            <a href="#" aria-label="ANG on Instagram (link to be confirmed)" className="p-2 border border-bone/20 hover:border-bone/60 transition-colors">
              <Instagram size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="eyebrow text-bone mb-5">Navigation</h3>
          <ul className="space-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-bone transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-bone mb-5">Resources</h3>
          <ul className="space-y-3 text-sm">
            {resources.map((r) => (
              <li key={r.id}>
                <a href="#resources" className="hover:text-bone transition-colors">
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-bone mb-5">Contact</h3>
          <p className="text-sm">
            info@ang.example
            <br />
            Contact details to be confirmed
            <br />
            Technical documents available on request
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-content mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs">
          <span>&copy; {new Date().getFullYear()} ANG. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-bone/90">Privacy Policy</a>
            <a href="#" className="hover:text-bone/90">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
