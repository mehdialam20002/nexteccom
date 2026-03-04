import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/store/useStore";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="px-6 pb-24 pt-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="surface-panel-strong mx-auto max-w-xl p-10"
          >
            <ShoppingBag className="mx-auto mb-6 h-16 w-16 text-muted-foreground/40" />
            <h1 className="mb-2 font-display text-3xl font-bold text-foreground">Your cart is empty</h1>
            <p className="mb-8 font-body text-muted-foreground">Looks like you have not added anything yet.</p>
            <Link
              to="/products"
              className="inline-flex rounded-full bg-primary px-8 py-3.5 font-display text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Start shopping
            </Link>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative overflow-hidden pb-24 pt-24 lg:pt-28">
        <span className="floating-orb -left-16 top-28 h-56 w-56 bg-primary/20" />
        <div className="container relative mx-auto px-6 lg:px-8">
          <Link
            to="/products"
            className="mb-8 inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue shopping
          </Link>

          <h1 className="mb-10 font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Shopping Cart</h1>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-14">
            <div className="space-y-4 lg:col-span-2">
              {cart.map((item, i) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="surface-panel flex gap-4 p-4 lg:gap-6"
                >
                  <Link to={`/product/${item.product.id}`} className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl lg:h-28 lg:w-28">
                    <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display font-semibold text-foreground">{item.product.name}</h3>
                        <p className="font-body text-sm text-muted-foreground">{item.product.category}</p>
                      </div>
                      <span className="font-display text-lg font-semibold text-foreground">${item.product.price * item.quantity}</span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border bg-background">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-display text-sm font-semibold text-foreground">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2 text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div>
              <div className="surface-panel-strong sticky top-28 p-6">
                <h3 className="mb-6 font-display text-lg font-semibold text-foreground">Order Summary</h3>

                <div className="mb-6 space-y-3">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">${cartTotal()}</span>
                  </div>
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">{cartTotal() >= 100 ? "Free" : "$12"}</span>
                  </div>
                </div>

                <div className="mb-6 flex justify-between border-t border-border pt-4">
                  <span className="font-display font-semibold text-foreground">Total</span>
                  <span className="font-display text-xl font-bold text-foreground">${cartTotal() + (cartTotal() >= 100 ? 0 : 12)}</span>
                </div>

                <Link to="/checkout" className="block">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="w-full rounded-full bg-primary px-8 py-4 font-display text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Proceed to checkout
                  </motion.button>
                </Link>

                <p className="mt-4 text-center font-body text-xs text-muted-foreground">Free shipping on orders over $100</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
