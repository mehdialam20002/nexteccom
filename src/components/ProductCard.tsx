import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { useStore } from "@/store/useStore";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWished = wishlist.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group"
    >
      <div className="surface-panel relative mb-4 overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <div className="aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </Link>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {product.badge}
          </span>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleWishlist(product.id)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-background/90 shadow-medium backdrop-blur-sm transition-colors"
          >
            <Heart className={`h-4 w-4 ${isWished ? "fill-accent text-accent" : "text-foreground"}`} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-medium"
          >
            <ShoppingBag className="h-4 w-4" />
          </motion.button>
        </div>

        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-foreground/75 to-transparent p-3 transition-transform duration-300 group-hover:translate-y-0">
          <button
            onClick={() => addToCart(product)}
            className="w-full rounded-full bg-background px-4 py-2 text-xs font-medium text-foreground"
          >
            Quick add to cart
          </button>
        </div>
      </div>

      <Link to={`/product/${product.id}`} className="space-y-2">
        <div className="flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviews} reviews)
          </span>
        </div>
        <h3 className="font-display text-sm font-semibold text-foreground lg:text-base">{product.name}</h3>
        <p className="line-clamp-2 font-body text-xs text-muted-foreground">{product.description}</p>
        <div className="flex items-center gap-2 pt-0.5">
          <span className="font-display font-semibold text-foreground">${product.price}</span>
          {product.originalPrice && <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>}
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
