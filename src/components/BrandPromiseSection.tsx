import { motion } from "framer-motion";
import { Clock3, PackageCheck, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Premium Quality Promise",
    text: "Each product is selected for material quality, durability, and long-term value.",
  },
  {
    icon: PackageCheck,
    title: "Safe & Reliable Delivery",
    text: "Fast dispatch, tracking updates, and secure packaging for every order.",
  },
  {
    icon: Clock3,
    title: "Support That Responds",
    text: "Quick help for order updates, product queries, and returns when needed.",
  },
];

const BrandPromiseSection = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-accent">Why Choose LUXE</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Designed for quality, delivery, and trust
          </h2>
          <p className="mx-auto mt-2 max-w-2xl font-body text-muted-foreground">
            We focus on premium essentials and a reliable buying experience, not just catalog size.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {pillars.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="surface-panel-strong p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandPromiseSection;
