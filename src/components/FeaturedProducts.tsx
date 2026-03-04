import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

const FeaturedProducts = () => {
  const featured = products.slice(0, 4);

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-accent">Curated Drop</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Featured Picks This Week</h2>
            <p className="mt-2 max-w-lg font-body text-muted-foreground">
              Handpicked essentials with high ratings, premium build quality, and timeless utility.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 font-display text-sm text-foreground transition-colors hover:bg-secondary"
          >
            View all products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
