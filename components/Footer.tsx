import Link from "next/link";
import { COMPANY } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Roll Forming Machines", href: "/machines" },
  { label: "Roll Formed Products", href: "/products" },
  { label: "Industries Served", href: "/industries" },
  { label: "Global Exports", href: "/exports" },
  { label: "Line & Coil Estimator", href: "/tools/roll-forming-estimator" },
  { label: "Engineering Guides", href: "/blog" },
  { label: "Engineering Glossary", href: "/glossary" },
  { label: "About Sedvik", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

const machineLinks = [
  { label: "Standard Roll Forming", href: "/machines/standard-roll-forming-machine" },
  { label: "Roofing Roll Forming", href: "/machines/roofing-roll-forming-machine" },
  { label: "Highway Guard Rail", href: "/machines/guard-rail-roll-forming-machine" },
  { label: "Automotive Roll Forming", href: "/machines/automotive-roll-forming-machine" },
  { label: "Storage Rack Roll Forming", href: "/machines/storage-rack-roll-forming-machine" },
  { label: "Greenhouse Channels", href: "/machines/greenhouse-roll-forming-machine" },
];

export default function Footer() {
  return (
    <footer
      className="bg-slate-50 dark:bg-[#0A0A0A] border-t border-slate-200 dark:border-[#1F2937]"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-display text-3xl text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              aria-label="Sedvik Industries Home"
            >
              SED<span className="text-blue-600">VIK</span>
            </Link>
            <p className="text-slate-600 dark:text-gray-400 text-sm mt-4 leading-relaxed">
              Custom rollforming machine manufacturers &amp; precision cold-formed steel profile
              suppliers in Peenya, Bangalore since 1986.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              {["Est. 1986, Bangalore", "COPRA Software - dataM Germany"].map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 bg-blue-600/10 border border-blue-600/20 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <svg className="w-4 h-4 text-blue-500" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 1L10.09 5.26L14.9 6L11.45 9.35L12.18 14.2L8 11.77L3.82 14.2L4.55 9.35L1.1 6L5.91 5.26Z" />
                    </svg>
                  </div>
                  <span className="text-slate-600 dark:text-gray-400 text-xs font-mono">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h2 className="font-display text-lg text-slate-900 dark:text-white mb-6 tracking-wider">
              QUICK LINKS
            </h2>
            <ul className="space-y-3" role="list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span
                      className="block w-3 h-px bg-slate-300 dark:bg-[#1F2937] group-hover:bg-blue-600 transition-colors"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Machines */}
          <div>
            <h2 className="font-display text-lg text-slate-900 dark:text-white mb-6 tracking-wider">
              POPULAR MACHINES
            </h2>
            <ul className="space-y-3" role="list">
              {machineLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span
                      className="block w-3 h-px bg-slate-300 dark:bg-[#1F2937] group-hover:bg-blue-600 transition-colors"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h2 className="font-display text-lg text-slate-900 dark:text-white mb-6 tracking-wider">
              CONTACT
            </h2>
            <address className="not-italic space-y-4">
              <div>
                <div className="text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-1">
                  Factory &amp; Office
                </div>
                <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">
                  Plot # 390, Peenya Industrial Area,
                  <br />
                  Phase IV, 10th Cross,
                  <br />
                  Bengaluru 560 058, India
                </p>
              </div>
              <div>
                <div className="text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-1">
                  Phone
                </div>
                <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed space-y-1">
                  <span className="block">
                    <a
                      href={COMPANY.phoneOfficeHref}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      +91-080-25452669
                    </a>{" "}
                    /{" "}
                    <a
                      href="tel:+918025450736"
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      25450736
                    </a>
                  </span>
                  <span className="block">
                    Mobile:{" "}
                    <a
                      href={COMPANY.phoneMobileHref}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {COMPANY.phoneMobile}
                    </a>
                  </span>
                </p>
              </div>
              <div>
                <div className="text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-1">
                  Email
                </div>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors"
                >
                  {COMPANY.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-200 dark:border-[#1F2937] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 dark:text-gray-400 text-xs">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy-policy"
              className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/quality-policy"
              className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs transition-colors"
            >
              Quality Policy
            </Link>
            <a
              href="/llms.txt"
              className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-mono transition-colors"
            >
              llms.txt
            </a>
            <a
              href="/site-index.yaml"
              className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-mono transition-colors"
            >
              site-index.yaml
            </a>
            <a
              href="/catalog.json"
              className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-mono transition-colors"
            >
              catalog.json
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
