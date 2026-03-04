import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, Minus, Plus, RotateCcw, Shield, Star, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="px-6 pb-24 pt-32 text-center">
          <div className="surface-panel-strong mx-auto max-w-xl p-10">
            <p className="font-body text-muted-foreground">Product not found.</p>
          </div>
        </div>
      </div>
    );
  }

  const isWished = wishlist.includes(product.id);
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative overflow-hidden pb-24 pt-24 lg:pt-28">
        <span className="floating-orb -right-16 top-28 h-56 w-56 bg-accent/35" />
        <div className="container relative mx-auto px-6 lg:px-8">
          <Link
            to="/products"
            className="mb-8 inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="surface-panel-strong mb-4 overflow-hidden">
                <img src={product.images[selectedImage]} alt={product.name} className="aspect-square w-full object-cover" />
              </div>

              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition-colors ${
                      selectedImage === i ? "border-accent" : "border-transparent"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="surface-panel-strong p-6 lg:p-8"
            >
              {product.badge && (
                <span className="mb-4 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{product.badge}</span>
              )}

              <h1 className="mb-3 font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">{product.name}</h1>

              <div className="mb-6 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`} />
                  ))}
                </div>
                <span className="font-body text-sm text-muted-foreground">
                  {product.rating} - {product.reviews} reviews
                </span>
              </div>

              <div className="mb-8 flex items-center gap-3">
                <span className="font-display text-3xl font-bold text-foreground">${product.price}</span>
                {product.originalPrice && <span className="font-body text-lg text-muted-foreground line-through">${product.originalPrice}</span>}
              </div>

              <p className="mb-8 font-body leading-relaxed text-muted-foreground">{product.description}</p>

              <div className="mb-6 flex items-center gap-4">
                <div className="flex items-center rounded-full border border-border bg-background">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-display font-semibold text-foreground">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 text-muted-foreground transition-colors hover:text-foreground">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mb-10 flex items-center gap-3">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) addToCart(product);
                  }}
                  className="flex-1 rounded-full bg-primary px-8 py-4 font-display text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Add to cart
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={() => toggleWishlist(product.id)}
                  className={`rounded-full border p-4 transition-colors ${
                    isWished ? "border-accent bg-accent/10 text-accent" : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isWished ? "fill-accent" : ""}`} />
                </motion.button>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-border pt-8">
                {[
                  { icon: Truck, label: "Free shipping", sub: "Orders $100+" },
                  { icon: Shield, label: "2-year warranty", sub: "Full coverage" },
                  { icon: RotateCcw, label: "Easy returns", sub: "30-day policy" },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <item.icon className="mx-auto mb-2 h-5 w-5 text-muted-foreground" />
                    <p className="font-display text-xs font-semibold text-foreground">{item.label}</p>
                    <p className="font-body text-xs text-muted-foreground">{item.sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {related.length > 0 && (
            <div className="mt-24">
              <h2 className="mb-8 font-display text-2xl font-bold tracking-tight text-foreground">You may also like</h2>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;
