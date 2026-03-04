import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah L.",
    role: "Product Designer",
    text: "The quality is exceptional. Every detail is thoughtfully crafted, from packaging to the product itself.",
    rating: 5,
  },
  {
    name: "James M.",
    role: "Consultant",
    text: "LUXE changed how I buy essentials. Fewer purchases, better quality, and zero regret.",
    rating: 5,
  },
  {
    name: "Emma K.",
    role: "Creative Lead",
    text: "Fast delivery and excellent build quality. This is one of the few stores that feels genuinely premium.",
    rating: 5,
  },
];

const stats = [
  { label: "Average Rating", value: "4.9/5" },
  { label: "Repeat Customers", value: "72%" },
  { label: "Orders Delivered", value: "45k+" },
];

const TestimonialSection = () => {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-accent">Social Proof</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Loved by customers across categories</h2>
        </motion.div>

        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="surface-panel p-4 text-center">
              <p className="font-display text-2xl font-bold text-foreground">{item.value}</p>
              <p className="font-body text-xs text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="surface-panel-strong p-8"
            >
              <div className="mb-4 flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mb-6 font-body leading-relaxed text-foreground">"{t.text}"</p>
              <p className="font-display text-sm font-semibold text-foreground">{t.name}</p>
              <p className="font-body text-xs text-muted-foreground">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
