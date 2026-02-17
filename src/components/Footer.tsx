import Link from "next/link";

const footerLinks = {
  Product: [
    { href: "/football/predictions", label: "Predictions" },
    { href: "/football/acca", label: "Acca Builder" },
    { href: "/leagues", label: "Leagues" },
  ],
  Markets: [
    { href: "/football/predictions?type=1x2", label: "1X2 Tips" },
    { href: "/football/predictions?type=btts", label: "BTTS Tips" },
    { href: "/football/predictions?type=over-under", label: "Over/Under" },
  ],
  Company: [
    { href: "#", label: "About Us" },
    { href: "#", label: "Contact" },
    { href: "#", label: "Terms & Conditions" },
    { href: "#", label: "Privacy Policy" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-surface-lighter bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-bold text-black text-lg">
                SB
              </div>
              <span className="text-xl font-bold text-text-primary">
                Smart<span className="text-primary">Bet</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-text-secondary leading-relaxed">
              AI-powered football predictions, detailed statistics, and smart tools to help you make better betting decisions.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-text-primary">{category}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-surface-lighter pt-8 sm:flex-row">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} SmartBet. All rights reserved.
          </p>
          <p className="text-xs text-text-muted leading-relaxed max-w-xl text-center sm:text-right">
            SmartBet provides predictions and statistics for informational purposes only.
            We do not accept bets or handle real money. Please gamble responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}
