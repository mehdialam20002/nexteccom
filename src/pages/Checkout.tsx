import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/store/useStore";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useStore();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  });

  const shipping = cartTotal() >= 100 ? 0 : 12;
  const total = cartTotal() + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to place an order");
      navigate("/auth");
      return;
    }

    setLoading(true);

    try {
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          total,
          status: "confirmed",
          shipping_address: form,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const items = cart.map((item) => ({
        order_id: order.id,
        product_name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        image_url: item.product.image,
      }));

      const { error: itemsError } = await supabase.from("order_items").insert(items);
      if (itemsError) throw itemsError;

      clearCart();
      navigate(`/order-confirmation/${order.id}`);
      toast.success("Order placed successfully");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3.5 font-body text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring";

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="px-6 pb-24 pt-32 text-center">
          <div className="surface-panel-strong mx-auto max-w-xl p-10">
            <h1 className="mb-4 font-display text-2xl font-bold text-foreground">Your cart is empty</h1>
            <Link
              to="/products"
              className="inline-block rounded-full bg-primary px-8 py-3.5 font-display text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Shop now
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative overflow-hidden pb-24 pt-24 lg:pt-28">
        <span className="floating-orb right-10 top-24 h-52 w-52 bg-accent/30" />
        <div className="container relative mx-auto px-6 lg:px-8">
          <Link
            to="/cart"
            className="mb-8 inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to cart
          </Link>

          <h1 className="mb-10 font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Checkout</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-14">
              <div className="space-y-8 lg:col-span-2">
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="surface-panel-strong p-6 lg:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <Truck className="h-5 w-5 text-accent" />
                    <h2 className="font-display text-lg font-semibold text-foreground">Shipping address</h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" required className={inputClass} />
                    </div>
                    <div className="sm:col-span-2">
                      <input name="address1" value={form.address1} onChange={handleChange} placeholder="Address line 1" required className={inputClass} />
                    </div>
                    <div className="sm:col-span-2">
                      <input name="address2" value={form.address2} onChange={handleChange} placeholder="Address line 2 (optional)" className={inputClass} />
                    </div>
                    <input name="city" value={form.city} onChange={handleChange} placeholder="City" required className={inputClass} />
                    <input name="state" value={form.state} onChange={handleChange} placeholder="State" required className={inputClass} />
                    <input name="zip" value={form.zip} onChange={handleChange} placeholder="ZIP code" required className={inputClass} />
                    <input name="country" value={form.country} onChange={handleChange} placeholder="Country" required className={inputClass} />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 }}
                  className="surface-panel-strong p-6 lg:p-8"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-accent" />
                    <h2 className="font-display text-lg font-semibold text-foreground">Payment</h2>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-5">
                    <p className="font-body text-sm text-muted-foreground">Payment integration is ready. Connect Stripe for live payments.</p>
                  </div>
                </motion.div>
              </div>

              <div>
                <div className="surface-panel-strong sticky top-28 p-6">
                  <h3 className="mb-6 font-display text-lg font-semibold text-foreground">Order summary</h3>

                  <div className="mb-4 space-y-3">
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex items-center gap-3">
                        <img src={item.product.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="font-body text-sm text-foreground">{item.product.name}</p>
                          <p className="font-body text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-display text-sm font-semibold text-foreground">${item.product.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-4 space-y-2 border-t border-border pt-4">
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">${cartTotal()}</span>
                    </div>
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground">{shipping === 0 ? "Free" : `$${shipping}`}</span>
                    </div>
                  </div>

                  <div className="mb-6 flex justify-between border-t border-border pt-4">
                    <span className="font-display font-semibold text-foreground">Total</span>
                    <span className="font-display text-xl font-bold text-foreground">${total}</span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-primary px-8 py-4 font-display text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? "Placing order..." : "Place order"}
                  </motion.button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
