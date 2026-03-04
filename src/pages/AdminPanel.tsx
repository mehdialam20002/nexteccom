import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, Package, Pencil, Plus, ShoppingBag, Trash2, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Tab = "dashboard" | "products" | "orders" | "users";

type ProductRow = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  original_price: number | null;
  category: string;
  image_url: string | null;
  badge: string | null;
  in_stock: boolean;
};

type OrderRow = {
  id: string;
  created_at: string;
  total: number;
  status: string;
  user_id: string;
};

const AdminPanel = () => {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductRow | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    original_price: "",
    category: "",
    image_url: "",
    badge: "",
    in_stock: true,
  });

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "products", label: "Products", icon: ShoppingBag },
    { id: "orders", label: "Orders", icon: Package },
    { id: "users", label: "Users", icon: Users },
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);

    const [prodRes, orderRes] = await Promise.all([
      supabase.from("store_products").select("*").order("created_at", { ascending: false }),
      supabase.from("orders").select("id, created_at, total, status, user_id").order("created_at", { ascending: false }),
    ]);

    if (prodRes.error) toast.error(prodRes.error.message);
    if (orderRes.error) toast.error(orderRes.error.message);

    setProducts((prodRes.data as ProductRow[]) || []);
    setOrders((orderRes.data as OrderRow[]) || []);
    setLoading(false);
  };

  const stats = useMemo(() => {
    const revenue = orders.reduce((sum, order) => sum + Number(order.total), 0);
    const users = new Set(orders.map((o) => o.user_id)).size;
    const pendingOrders = orders.filter((o) => o.status !== "delivered").length;

    return { products: products.length, orders: orders.length, revenue, users, pendingOrders };
  }, [orders, products]);

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      original_price: "",
      category: "",
      image_url: "",
      badge: "",
      in_stock: true,
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.category) {
      toast.error("Name, price and category are required");
      return;
    }

    const data = {
      name: form.name,
      description: form.description || null,
      price: Number(form.price),
      original_price: form.original_price ? Number(form.original_price) : null,
      category: form.category,
      image_url: form.image_url || null,
      badge: form.badge || null,
      in_stock: form.in_stock,
    };

    if (editingProduct) {
      const { error } = await supabase.from("store_products").update(data).eq("id", editingProduct.id);
      if (error) return toast.error(error.message);
      toast.success("Product updated");
    } else {
      const { error } = await supabase.from("store_products").insert(data);
      if (error) return toast.error(error.message);
      toast.success("Product added");
    }

    resetForm();
    fetchData();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("store_products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Product deleted");
    fetchData();
  };

  const handleEditProduct = (product: ProductRow) => {
    setForm({
      name: product.name,
      description: product.description || "",
      price: String(product.price),
      original_price: product.original_price ? String(product.original_price) : "",
      category: product.category,
      image_url: product.image_url || "",
      badge: product.badge || "",
      in_stock: product.in_stock,
    });

    setEditingProduct(product);
    setShowForm(true);
  };

  const updateOrderStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Order status updated");
    fetchData();
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-ring";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative overflow-hidden pb-24 pt-24 lg:pt-28">
        <span className="floating-orb -right-12 top-20 h-52 w-52 bg-accent/30" />

        <div className="container relative mx-auto px-6 lg:px-8">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to store
          </Link>

          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Admin Control Center</h1>
              <p className="mt-1 font-body text-muted-foreground">Manage products, orders, and customer activity from one place.</p>
            </div>
            <div className="surface-panel flex gap-3 px-4 py-2.5">
              <p className="font-body text-sm text-muted-foreground">Live orders</p>
              <p className="font-display text-sm font-semibold text-foreground">{stats.orders}</p>
            </div>
          </div>

          <div className="mb-8 flex gap-2 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 font-body text-sm transition-colors ${
                  tab === t.id ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="surface-panel p-6 text-sm text-muted-foreground">Loading admin data...</div>
          ) : (
            <>
              {tab === "dashboard" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { label: "Products", value: stats.products, icon: ShoppingBag },
                    { label: "Orders", value: stats.orders, icon: Package },
                    { label: "Revenue", value: `$${stats.revenue.toFixed(0)}`, icon: BarChart3 },
                    { label: "Customers", value: stats.users, icon: Users },
                    { label: "Pending", value: stats.pendingOrders, icon: Package },
                  ].map((s) => (
                    <div key={s.label} className="surface-panel p-6">
                      <s.icon className="mb-3 h-5 w-5 text-muted-foreground" />
                      <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
                      <p className="font-body text-sm text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {tab === "products" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <p className="font-body text-muted-foreground">{products.length} products in catalog</p>
                    <button
                      onClick={() => {
                        resetForm();
                        setShowForm(true);
                      }}
                      className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                    >
                      <Plus className="h-4 w-4" />
                      Add product
                    </button>
                  </div>

                  {showForm && (
                    <div className="surface-panel-strong mb-6 p-5 lg:p-6">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 className="font-display text-lg font-semibold text-foreground">{editingProduct ? "Edit product" : "Create new product"}</h2>
                        <button onClick={resetForm} className="font-body text-sm text-muted-foreground transition-colors hover:text-foreground">
                          Cancel
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass} />
                        <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={inputClass} />
                        <input placeholder="Original price" value={form.original_price} onChange={(e) => setForm({ ...form, original_price: e.target.value })} className={inputClass} />
                        <input placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="sm:col-span-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-ring" />
                        <input placeholder="Badge" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} className={inputClass} />
                        <label className="flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground">
                          <input type="checkbox" checked={form.in_stock} onChange={(e) => setForm({ ...form, in_stock: e.target.checked })} />
                          In stock
                        </label>
                        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="sm:col-span-2 min-h-24 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-ring" />
                      </div>

                      <button onClick={handleSave} className="mt-4 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                        {editingProduct ? "Update product" : "Save product"}
                      </button>
                    </div>
                  )}

                  <div className="space-y-3">
                    {products.map((product) => (
                      <div key={product.id} className="surface-panel flex items-center gap-4 p-4">
                        {product.image_url && <img src={product.image_url} alt="" className="h-14 w-14 rounded-lg object-cover" />}
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display font-semibold text-foreground">{product.name}</p>
                          <p className="font-body text-sm text-muted-foreground">{product.category} - ${product.price}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleEditProduct(product)} className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button onClick={() => handleDelete(product.id)} className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {products.length === 0 && <p className="py-8 text-center font-body text-muted-foreground">No products yet. Add your first product above.</p>}
                  </div>
                </motion.div>
              )}

              {tab === "orders" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  {orders.map((order) => (
                    <div key={order.id} className="surface-panel flex flex-wrap items-center gap-3 p-4">
                      <div className="min-w-[200px] flex-1">
                        <p className="font-display font-semibold text-foreground">Order #{order.id.slice(0, 8)}</p>
                        <p className="font-body text-sm text-muted-foreground">{new Date(order.created_at).toLocaleString()} - ${Number(order.total).toFixed(2)}</p>
                      </div>
                      <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)} className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground outline-none">
                        {["confirmed", "processing", "shipped", "delivered", "cancelled"].map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                  {orders.length === 0 && <p className="py-8 text-center font-body text-muted-foreground">No orders found.</p>}
                </motion.div>
              )}

              {tab === "users" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="surface-panel p-6">
                  <h2 className="mb-2 font-display text-xl font-semibold text-foreground">Customer overview</h2>
                  <p className="font-body text-muted-foreground">Unique customers with placed orders: {stats.users}</p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {Array.from(new Set(orders.map((order) => order.user_id))).map((userId) => (
                      <div key={userId} className="rounded-xl border border-border bg-background p-3 font-body text-sm text-foreground">
                        User ID: {userId.slice(0, 8)}...
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
