import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const categories = [
  { name: "Bags & Leather", image: product1, count: 24, desc: "Daily carry with premium finish" },
  { name: "Electronics", image: product2, count: 18, desc: "Clean audio and smart utility" },
  { name: "Watches", image: product3, count: 12, desc: "Minimal form, timeless details" },
];

const CategorySection = () => {
  return (
    <section className="bg-card/70 py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-accent">Browse Smartly</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Shop by Category</h2>
          <p className="mt-2 max-w-2xl font-body text-muted-foreground">
            Explore focused categories instead of endless scrolling. Everything is selected for quality and daily usefulness.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to="/products" className="group relative block aspect-[4/5] overflow-hidden rounded-2xl">
                <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-primary-foreground">{cat.name}</h3>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/20 backdrop-blur-sm transition-colors group-hover:bg-background/35">
                      <ArrowUpRight className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>
                  <p className="font-body text-sm text-primary-foreground/80">{cat.desc}</p>
                  <p className="mt-1 font-body text-xs text-primary-foreground/65">{cat.count} products</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
