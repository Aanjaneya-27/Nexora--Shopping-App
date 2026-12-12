import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Store,
  PlusCircle,
  Package,
  IndianRupee,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/mockProducts';
import { formatINR } from '../utils/formatters';

const ORDER_STATUSES = ['Order Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

const SAMPLE_UNSPLASH_IMAGES = [
  {
    label: 'Smartphone',
    url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Headphones',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Sneakers',
    url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Smartwatch',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  },
];

export default function SellerDashboardPage() {
  const { products, orders, addProduct, updateOrderStatus } = useStore();

  const [form, setForm] = useState({
    title: '',
    brand: '',
    category: 'Electronics',
    price: '',
    mrp: '',
    seller: 'SuperComNet',
    image: SAMPLE_UNSPLASH_IMAGES[0].url,
    color: 'Obsidian Black',
    variant: 'Standard',
    highlights: '1 Year Brand Warranty\nFree Express Delivery\nNexora Assured',
  });

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.price || !form.mrp) return;
    addProduct(form);
    setForm((prev) => ({
      ...prev,
      title: '',
      brand: '',
      price: '',
      mrp: '',
    }));
  };

  return (
    <main className="max-w-[1360px] w-full mx-auto px-4 py-6 flex flex-col gap-5 flex-1">
      {/* Header Banner */}
      <div className="bg-light-surface rounded border border-light-outline-variant p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded bg-blue-tint text-royal-blue flex items-center justify-center">
            <Store className="w-6 h-6" />
          </span>
          <div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Nexora Seller Hub
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Add new catalog products &amp; update live order delivery statuses
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/products"
            className="px-4 py-2 rounded border border-royal-blue text-royal-blue font-label text-label-md hover:bg-blue-tint"
          >
            View Storefront
          </Link>
          <Link
            to="/orders"
            className="px-4 py-2 rounded bg-royal-blue text-white font-label text-label-md hover:bg-light-primary-dark"
          >
            Open Order Tracker
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-light-surface rounded border border-light-outline-variant p-4 shadow-sm flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-success-tint text-emerald-text flex items-center justify-center">
            <IndianRupee className="w-5 h-5" />
          </span>
          <div>
            <p className="font-label text-label-md text-light-on-surface-variant">Total GMV</p>
            <p className="font-headline text-headline-md font-bold text-light-on-surface tabular-nums">
              {formatINR(totalRevenue)}
            </p>
          </div>
        </div>

        <div className="bg-light-surface rounded border border-light-outline-variant p-4 shadow-sm flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-blue-tint text-royal-blue flex items-center justify-center">
            <Package className="w-5 h-5" />
          </span>
          <div>
            <p className="font-label text-label-md text-light-on-surface-variant">Active Orders</p>
            <p className="font-headline text-headline-md font-bold text-light-on-surface tabular-nums">
              {orders.length}
            </p>
          </div>
        </div>

        <div className="bg-light-surface rounded border border-light-outline-variant p-4 shadow-sm flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-promo-tint text-cart-orange flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </span>
          <div>
            <p className="font-label text-label-md text-light-on-surface-variant">Catalog SKUs</p>
            <p className="font-headline text-headline-md font-bold text-light-on-surface tabular-nums">
              {products.length}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Add New Mock Product Form (5 cols) */}
        <section className="lg:col-span-5 bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-light-outline-variant flex items-center gap-2 bg-light-surface-container-low">
            <PlusCircle className="w-5 h-5 text-royal-blue" />
            <h2 className="font-title text-title-md text-light-on-surface">Add New Product</h2>
          </div>

          <form onSubmit={handleAddProduct} className="p-5 flex flex-col gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Product Title *
              </span>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Nothing Ear (a) Wireless ANC"
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Brand</span>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="e.g. Nothing"
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Category
                </span>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md bg-white"
                >
                  {CATEGORIES.filter((c) => c.slug !== 'all').map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.slug}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Selling Price (₹) *
                </span>
                <input
                  type="number"
                  required
                  min="1"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="7999"
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  MRP (₹) *
                </span>
                <input
                  type="number"
                  required
                  min="1"
                  value={form.mrp}
                  onChange={(e) => setForm({ ...form, mrp: e.target.value })}
                  placeholder="10999"
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md tabular-nums"
                />
              </label>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Image URL (or pick preset)
              </span>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-sm"
              />
              <div className="flex flex-wrap gap-2">
                {SAMPLE_UNSPLASH_IMAGES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setForm({ ...form, image: preset.url })}
                    className={`px-2.5 py-1 rounded text-label-sm border ${
                      form.image === preset.url
                        ? 'border-royal-blue bg-blue-tint text-royal-blue'
                        : 'border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Highlights (one per line)
              </span>
              <textarea
                rows={3}
                value={form.highlights}
                onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-sm"
              />
            </label>

            <button
              type="submit"
              className="mt-1 py-3 rounded bg-buy-orange text-white font-label text-label-lg font-bold tracking-wide hover:opacity-95"
            >
              PUBLISH PRODUCT LIVE
            </button>
          </form>
        </section>

        {/* Right: Order Fulfillment & Status Switcher (7 cols) */}
        <section className="lg:col-span-7 bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
            <h2 className="font-title text-title-md text-light-on-surface">
              Live Order Fulfillment ({orders.length})
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Toggle status to update tracking stepper
            </span>
          </div>

          <div className="divide-y divide-light-outline-variant">
            {orders.map((order) => (
              <div key={order.id} className="p-4 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-mono-sm font-semibold text-royal-blue">
                      #{order.id}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {order.address?.name} • {order.address?.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-title text-title-sm font-bold tabular-nums">
                      {formatINR(order.totalAmount)}
                    </span>
                    <Link
                      to={`/order/${order.id}`}
                      className="inline-flex items-center gap-1 text-label-md text-royal-blue hover:underline"
                    >
                      <span>Track</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <p className="font-body text-body-sm text-light-on-surface">
                  {order.items.map((i) => `${i.title} (×${i.qty})`).join(', ')}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {ORDER_STATUSES.map((st) => {
                    const active = order.status === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateOrderStatus(order.id, st)}
                        className={`px-3 py-1.5 rounded font-label text-label-md transition-colors ${
                          active
                            ? 'bg-emerald-green text-white font-bold shadow-sm'
                            : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-royal-blue hover:text-royal-blue'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
