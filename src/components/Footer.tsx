import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-16">
          <div className="md:col-span-1">
            <h3 className="mb-4 font-display text-xl font-bold text-foreground">LUXE</h3>
            <p className="font-body text-sm leading-relaxed text-muted-foreground">
              Curated premium goods for the modern individual. Quality craftsmanship meets timeless design.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">Shop</h4>
            <ul className="space-y-2.5">
              {["New Arrivals", "Best Sellers", "Collections", "Sale"].map((item) => (
                <li key={item}>
                  <Link to="/products" className="font-body text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">Company</h4>
            <ul className="space-y-2.5">
              {["About", "Sustainability", "Careers", "Press"].map((item) => (
                <li key={item}>
                  <span className="cursor-pointer font-body text-sm text-muted-foreground transition-colors hover:text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">Support</h4>
            <ul className="space-y-2.5">
              {["Contact", "Shipping", "Returns", "FAQ"].map((item) => (
                <li key={item}>
                  <span className="cursor-pointer font-body text-sm text-muted-foreground transition-colors hover:text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="font-body text-xs text-muted-foreground">Copyright 2026 LUXE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <span key={item} className="cursor-pointer font-body text-xs text-muted-foreground transition-colors hover:text-foreground">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
