import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const OrderConfirmation = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative flex items-center justify-center overflow-hidden px-6 pb-24 pt-32">
        <span className="floating-orb -left-16 top-24 h-56 w-56 bg-primary/20" />
        <span className="floating-orb -right-12 bottom-20 h-52 w-52 bg-accent/25" style={{ animationDelay: "1s" }} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="surface-panel-strong w-full max-w-lg p-10 text-center"
        >
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.18, type: "spring" }}>
            <CheckCircle className="mx-auto mb-6 h-20 w-20 text-accent" />
          </motion.div>

          <h1 className="mb-3 font-display text-3xl font-bold text-foreground">Order confirmed</h1>
          <p className="mb-2 font-body text-muted-foreground">Thank you for your purchase.</p>
          <p className="mb-8 font-body text-sm text-muted-foreground">
            Order ID: <span className="font-mono text-foreground">{id?.slice(0, 8)}</span>
          </p>

          <div className="mb-8 flex items-center justify-center gap-3 rounded-xl border border-border bg-card p-4">
            <Package className="h-5 w-5 text-muted-foreground" />
            <p className="font-body text-sm text-muted-foreground">You will receive a confirmation email shortly.</p>
          </div>

          <Link
            to="/products"
            className="inline-block rounded-full bg-primary px-8 py-3.5 font-display text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Continue shopping
          </Link>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderConfirmation;
