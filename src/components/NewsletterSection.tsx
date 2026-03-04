import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const benefits = ["Early access to launches", "Member-only drops", "Styling and care tips"];

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="bg-primary py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border border-primary-foreground/20 bg-primary-foreground/5 p-8 lg:grid-cols-2 lg:p-10"
        >
          <div>
            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.28em] text-primary-foreground/80">Newsletter</p>
            <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-primary-foreground lg:text-4xl">Get useful updates, not spam</h2>
            <p className="mb-5 font-body text-primary-foreground/75">
              Join our community for product launches, exclusive offers, and practical style updates every week.
            </p>
            <div className="space-y-2">
              {benefits.map((item) => (
                <p key={item} className="flex items-center gap-2 font-body text-sm text-primary-foreground/80">
                  <Check className="h-4 w-4 text-accent" />
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-5 py-3.5 font-body text-sm text-primary-foreground placeholder:text-primary-foreground/45 outline-none transition-colors focus:border-primary-foreground/45"
            />
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-display text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">
              Subscribe now
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center font-body text-xs text-primary-foreground/55">By subscribing, you agree to receive marketing updates.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
