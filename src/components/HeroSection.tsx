import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const metrics = [
  { label: "Products Curated", value: "250+" },
  { label: "Customer Rating", value: "4.9/5" },
  { label: "Orders Delivered", value: "45k+" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden pb-14 pt-28 lg:pt-32">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Premium lifestyle collection" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/84 to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20" />
      </div>

      <span className="floating-orb left-[-80px] top-[120px] h-56 w-56 bg-accent/30" />
      <span className="floating-orb right-[-50px] top-[220px] h-48 w-48 bg-primary/25" style={{ animationDelay: "1s" }} />

      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/65 px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.26em] text-foreground/90 backdrop-blur-md"
            >
              <Star className="h-3.5 w-3.5 text-accent" />
              Summer 2026 Signature Drop
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-balance mb-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              Shop the
              <span className="text-accent"> best premium essentials </span>
              in one place.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mb-8 max-w-2xl font-body text-lg leading-relaxed text-muted-foreground"
            >
              Clean design, premium materials, and trusted delivery. Built for people who want fewer but better products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mb-8 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
              >
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-8 py-4 font-display text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-secondary"
              >
                Explore Best Sellers
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {metrics.map((item) => (
                <div key={item.label} className="rounded-xl border border-border/70 bg-background/65 p-3 text-center backdrop-blur-sm">
                  <p className="font-display text-xl font-bold text-foreground">{item.value}</p>
                  <p className="font-body text-[11px] text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="surface-panel-strong overflow-hidden bg-background/70 backdrop-blur-xl"
          >
            <div className="relative">
              <img src={heroBg} alt="Featured hero product" className="h-[320px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/80">Editor Pick</p>
                <p className="mt-1 font-display text-2xl font-bold text-primary-foreground">Modern Lifestyle Essentials</p>
                <p className="mt-1 max-w-sm font-body text-sm text-primary-foreground/80">
                  Crafted products that look premium and perform daily.
                </p>
                <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground">
                  <PlayCircle className="h-4 w-4" />
                  Watch Story
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
