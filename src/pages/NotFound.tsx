import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex items-center justify-center px-6 pb-24 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-panel-strong w-full max-w-xl p-10 text-center"
        >
          <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.3em] text-accent">404</p>
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground">Page not found</h1>
          <p className="mb-8 font-body text-muted-foreground">
            The page <span className="font-mono text-foreground">{location.pathname}</span> does not exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
