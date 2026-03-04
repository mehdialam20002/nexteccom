import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/data/products";

const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Rating"];

const Products = () => {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Newest");

  const filtered = useMemo(() => {
    const result = category === "All" ? products : products.filter((p) => p.category === category);

    switch (sort) {
      case "Price: Low to High":
        return [...result].sort((a, b) => a.price - b.price);
      case "Price: High to Low":
        return [...result].sort((a, b) => b.price - a.price);
      case "Rating":
        return [...result].sort((a, b) => b.rating - a.rating);
      default:
        return result;
    }
  }, [category, sort]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative overflow-hidden pb-24 pt-24 lg:pt-28">
        <span className="floating-orb -right-20 top-28 h-56 w-56 bg-accent/35" />
        <div className="container relative mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.28em] text-accent">Catalog</p>
            <h1 className="mb-2 font-display text-4xl font-bold tracking-tight text-foreground lg:text-5xl">Shop Collection</h1>
            <p className="font-body text-muted-foreground">{filtered.length} products available</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="surface-panel mb-10 flex flex-wrap items-center gap-3 p-4"
          >
            <div className="mr-2 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span className="font-body text-sm text-muted-foreground">Filter</span>
            </div>

            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 font-body text-sm transition-all ${
                  category === cat
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}

            <div className="ml-auto w-full min-w-[180px] sm:w-auto">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full cursor-pointer rounded-full border border-border/80 bg-background px-4 py-2 font-body text-sm text-foreground outline-none transition-colors focus:border-ring"
              >
                {sortOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Products;
