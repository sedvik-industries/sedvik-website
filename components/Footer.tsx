const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Machines", href: "/#machines" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Industries", href: "/#industries" },
  { label: "About Us", href: "/#why-us" },
  { label: "Request a Quote", href: "/#contact" },
];

const capabilityLinks = [
  { label: "Rollforming", href: "/#capabilities" },
  { label: "Punching & Notching", href: "/#capabilities" },
  { label: "Cut-to-Length", href: "/#capabilities" },
  { label: "Custom Tooling", href: "/#capabilities" },
  { label: "Secondary Fabrication", href: "/#capabilities" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-[#0A0A0A] border-t border-slate-200 dark:border-[#1F2937]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="font-display text-3xl text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors" aria-label="Sedvik Home">
              SED<span className="text-blue-600">VIK</span>
            </a>
            <p className="text-slate-500 dark:text-gray-500 text-sm mt-4 leading-relaxed">
              Custom rollforming machine manufacturers for India&apos;s most demanding industrial applications. Engineering excellence since 1986.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              {["Est. 1986, Bangalore", "COPRA Software — dataM Germany"].map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600/10 border border-blue-600/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-500" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 1L10.09 5.26L14.9 6L11.45 9.35L12.18 14.2L8 11.77L3.82 14.2L4.55 9.35L1.1 6L5.91 5.26Z" />
                    </svg>
                  </div>
                  <span className="text-slate-500 dark:text-gray-500 text-xs font-mono">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-display text-lg text-slate-900 dark:text-white mb-6 tracking-wider">QUICK LINKS</h3>
            <ul className="space-y-3" role="list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-500 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors flex items-center gap-2 group">
                    <span className="block w-3 h-px bg-slate-300 dark:bg-[#1F2937] group-hover:bg-blue-600 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Capabilities */}
          <div>
            <h3 className="font-display text-lg text-slate-900 dark:text-white mb-6 tracking-wider">CAPABILITIES</h3>
            <ul className="space-y-3" role="list">
              {capabilityLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-500 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors flex items-center gap-2 group">
                    <span className="block w-3 h-px bg-slate-300 dark:bg-[#1F2937] group-hover:bg-blue-600 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="font-display text-lg text-slate-900 dark:text-white mb-6 tracking-wider">CONTACT</h3>
            <address className="not-italic space-y-4">
              <div>
                <div className="text-slate-400 dark:text-gray-600 text-xs tracking-widest uppercase mb-1">Office</div>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                  Plot # 390, Peenya Industrial Area,<br />
                  Phase IV, 10th Cross,<br />
                  Bangalore 560 058
                </p>
              </div>
              <div>
                <div className="text-slate-400 dark:text-gray-600 text-xs tracking-widest uppercase mb-1">Phone</div>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                  +91-080-25452669 / 25450736<br />
                  Mobile: +91-9880593093
                </p>
              </div>
              <div>
                <div className="text-slate-400 dark:text-gray-600 text-xs tracking-widest uppercase mb-1">Email</div>
                <a href="mailto:sedvikind@gmail.com" className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors">
                  sedvikind@gmail.com
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-200 dark:border-[#1F2937] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 dark:text-gray-600 text-xs">
            © {new Date().getFullYear()} Sedvik Industries Pty Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Quality Policy"].map((t) => (
              <a key={t} href="#" className="text-slate-400 dark:text-gray-600 hover:text-slate-600 dark:hover:text-gray-400 text-xs transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
