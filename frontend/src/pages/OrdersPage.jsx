import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  ReceiptText,
  Truck,
  Star,
  Printer,
  X,
  PackageCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

const STATUS_STEPS = ['Order Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

function OrderTrackingCard({ order, onOpenInvoice, onOpenReview }) {
  const activeIdx = Math.max(0, STATUS_STEPS.indexOf(order.status));
  const primaryItem = order.items[0];

  const getTimestamp = (step) => {
    if (step === 'Order Confirmed') return order.timeline?.confirmed || 'Confirmed';
    if (step === 'Shipped') return order.timeline?.shipped || 'Pending';
    if (step === 'Out for Delivery') return order.timeline?.outForDelivery || 'Pending';
    return order.timeline?.delivered || 'Pending';
  };

  const bannerText =
    order.status === 'Delivered'
      ? `Delivered on ${order.timeline?.delivered || 'schedule'} — Thank you for shopping with Nexora!`
      : order.status === 'Out for Delivery'
      ? 'Your package is out for delivery with our delivery partner — Arriving today by 8:00 PM'
      : order.status === 'Shipped'
      ? 'Your order has been shipped from Bengaluru Hub and is on the way.'
      : 'Your order is confirmed and being packed by the seller.';

  return (
    <section className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
      {/* Top Section: Delivery Address Summary + Download Invoice */}
      <div className="p-5 border-b border-light-outline-variant flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-title text-title-lg text-light-on-surface">Delivery Address</h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant bg-light-surface-container-low px-2 py-0.5 rounded border border-light-outline-variant">
              Order #{order.id}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Paid via {order.paymentMethod}
            </span>
          </div>
          <p className="font-title text-title-sm text-light-on-surface font-semibold">
            {order.address?.name}
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {order.address?.addressLine}, {order.address?.locality}, {order.address?.city},{' '}
            {order.address?.state} - {order.address?.pincode}
          </p>
          <p className="font-body text-body-sm text-light-on-surface tabular-nums">
            Phone number: <span className="font-semibold">{order.address?.phone}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenInvoice(order)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded border border-light-outline-variant bg-light-surface text-royal-blue hover:bg-blue-tint transition-colors duration-state-change font-label text-label-lg"
        >
          <ReceiptText className="w-4 h-4" aria-hidden="true" />
          <span>Download Invoice</span>
        </button>
      </div>

      {/* Middle Section: Product Details + 4-Milestone Visual Stepper */}
      <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-light-outline-variant">
        {/* Product Info (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <Link
                to={`/product/${item.productId}`}
                className="w-20 h-20 rounded border border-light-outline-variant bg-light-surface p-2 shrink-0 flex items-center justify-center"
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
              </Link>
              <div className="flex flex-col gap-1">
                <Link
                  to={`/product/${item.productId}`}
                  className="font-title text-title-md text-light-on-surface hover:text-royal-blue"
                >
                  {item.title}
                </Link>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.color} • {item.variant} | Qty: {item.qty}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Seller: {item.seller}
                </p>
                <p className="font-title text-title-lg font-bold text-light-on-surface tabular-nums pt-0.5">
                  {formatINR(item.price * item.qty)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Horizontal Visual Delivery Progress Stepper (7 cols) */}
        <div className="lg:col-span-7">
          <ol
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-start"
            aria-label="Order delivery progress"
          >
            {STATUS_STEPS.map((step, idx) => {
              const isCompleted = idx < activeIdx || (order.status === 'Delivered' && idx === 3);
              const isCurrent = idx === activeIdx && order.status !== 'Delivered';
              const lineActive = idx < activeIdx;

              return (
                <li key={step} className="flex flex-col gap-2">
                  <div className="flex items-center">
                    <span
                      className={`w-4 h-4 rounded-full shrink-0 ${
                        isCurrent
                          ? 'bg-emerald-green ring-4 ring-success-tint animate-pulse'
                          : isCompleted
                          ? 'bg-emerald-green'
                          : 'bg-light-outline-variant'
                      }`}
                    />
                    {idx < STATUS_STEPS.length - 1 && (
                      <span
                        className={`hidden sm:block h-1 flex-1 ${
                          lineActive ? 'bg-emerald-green' : 'bg-light-outline-variant'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`font-label text-label-md ${
                        isCurrent
                          ? 'text-emerald-text font-bold'
                          : isCompleted
                          ? 'text-light-on-surface font-semibold'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {step}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {getTimestamp(step)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Bottom Section: Live Courier Banner + Rate & Review Prompt */}
      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded bg-success-tint border border-emerald-green/30">
          <Truck className="w-5 h-5 text-emerald-text shrink-0" aria-hidden="true" />
          <p className="font-body text-body-md text-emerald-text font-semibold">{bannerText}</p>
        </div>

        {/* 5-Star Rate & Review Prompt */}
        <div className="p-4 rounded border border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-sm text-light-on-surface font-semibold">
              {order.review ? 'Your Submitted Review' : 'Rate & Review Product'}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {order.review
                ? `"${order.review.comment}"`
                : `Share your experience with ${primaryItem?.title} to help other shoppers.`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1" role="group" aria-label="Product star rating">
              {[1, 2, 3, 4, 5].map((starVal) => {
                const filled = (order.review?.rating || 0) >= starVal;
                return (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => onOpenReview(order, starVal)}
                    aria-label={`${starVal} stars`}
                    className={`p-1 transition-colors ${
                      filled
                        ? 'text-cart-orange'
                        : 'text-light-outline-variant hover:text-cart-orange'
                    }`}
                  >
                    <Star className="w-6 h-6 fill-current" />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => onOpenReview(order, order.review?.rating || 5)}
              className="px-3.5 py-1.5 rounded border border-royal-blue text-royal-blue font-label text-label-md hover:bg-blue-tint"
            >
              {order.review ? 'Edit Review' : 'Write Review'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function OrdersPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, submitOrderReview } = useStore();

  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [reviewModal, setReviewModal] = useState({
    open: false,
    order: null,
    rating: 5,
    comment: '',
  });

  const visibleOrders = id ? orders.filter((o) => o.id === id) : orders;

  const handleOpenReview = (order, initialRating = 5) => {
    setReviewModal({
      open: true,
      order,
      rating: initialRating,
      comment: order.review?.comment || '',
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewModal.order) return;
    submitOrderReview(
      reviewModal.order.id,
      reviewModal.order.items[0]?.productId,
      reviewModal.rating,
      reviewModal.comment.trim() || 'Great product and super fast Nexora delivery!'
    );
    setReviewModal({ open: false, order: null, rating: 5, comment: '' });
  };

  return (
    <main className="max-w-[1200px] w-full mx-auto px-4 py-5 flex flex-col gap-4 flex-1">
      {/* Breadcrumb Trail */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant no-print"
      >
        <Link to="/" className="hover:text-royal-blue">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/orders" className="hover:text-royal-blue">
          My Orders
        </Link>
        {id && (
          <>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-mono text-light-on-surface font-semibold">#{id}</span>
          </>
        )}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <h1 className="font-headline text-headline-md text-light-on-surface">
          {id ? `Tracking Order #${id}` : `My Orders (${orders.length})`}
        </h1>
        {id && (
          <button
            type="button"
            onClick={() => navigate('/orders')}
            className="font-label text-label-lg text-royal-blue hover:underline"
          >
            View All Orders
          </button>
        )}
      </div>

      {visibleOrders.length === 0 ? (
        <div className="bg-light-surface rounded border border-light-outline-variant p-12 text-center flex flex-col items-center gap-3">
          <PackageCheck className="w-12 h-12 text-royal-blue" />
          <h2 className="font-headline text-headline-md">No orders found</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Place an order from your cart to track live delivery milestones here.
          </p>
          <Link
            to="/products"
            className="mt-2 px-6 py-2.5 rounded bg-royal-blue text-white font-label text-label-lg"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {visibleOrders.map((order) => (
            <OrderTrackingCard
              key={order.id}
              order={order}
              onOpenInvoice={setInvoiceOrder}
              onOpenReview={handleOpenReview}
            />
          ))}
        </div>
      )}

      {/* Printable GST Invoice Modal */}
      {invoiceOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div
            id="printable-invoice"
            className="bg-white rounded border border-light-outline-variant shadow-xl max-w-2xl w-full p-6 md:p-8 flex flex-col gap-5 relative"
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Tax Invoice (GST)
                </h2>
                <p className="font-mono text-mono-sm text-light-on-surface-variant">
                  Invoice #INV-{invoiceOrder.id} • Order #{invoiceOrder.id}
                </p>
              </div>
              <div className="flex items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-royal-blue text-white font-label text-label-md hover:bg-light-primary-dark"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInvoiceOrder(null)}
                  aria-label="Close invoice"
                  className="p-2 rounded border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-sm">
              <div>
                <p className="font-label text-label-md uppercase text-light-on-surface-variant mb-1">
                  Sold By
                </p>
                <p className="font-semibold text-light-on-surface">
                  {invoiceOrder.items[0]?.seller || 'Nexora Retail Pvt Ltd'}
                </p>
                <p className="text-light-on-surface-variant">
                  GSTIN: 29AABCF8078M1Z5 • Bengaluru, Karnataka
                </p>
              </div>
              <div>
                <p className="font-label text-label-md uppercase text-light-on-surface-variant mb-1">
                  Billing &amp; Shipping Address
                </p>
                <p className="font-semibold text-light-on-surface">{invoiceOrder.address?.name}</p>
                <p className="text-light-on-surface-variant">
                  {invoiceOrder.address?.addressLine}, {invoiceOrder.address?.city} -{' '}
                  {invoiceOrder.address?.pincode}
                </p>
              </div>
            </div>

            <table className="w-full text-left border-collapse border border-light-outline-variant text-body-sm tabular-nums">
              <thead className="bg-light-surface-container-low">
                <tr>
                  <th className="p-2.5 border-b border-light-outline-variant">Item</th>
                  <th className="p-2.5 border-b border-light-outline-variant text-right">Qty</th>
                  <th className="p-2.5 border-b border-light-outline-variant text-right">Taxable</th>
                  <th className="p-2.5 border-b border-light-outline-variant text-right">GST (18%)</th>
                  <th className="p-2.5 border-b border-light-outline-variant text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {invoiceOrder.items.map((item, idx) => {
                  const lineTotal = item.price * item.qty;
                  const taxable = Math.round(lineTotal / 1.18);
                  const gst = lineTotal - taxable;
                  return (
                    <tr key={idx}>
                      <td className="p-2.5 font-medium">{item.title}</td>
                      <td className="p-2.5 text-right">{item.qty}</td>
                      <td className="p-2.5 text-right">{formatINR(taxable)}</td>
                      <td className="p-2.5 text-right">{formatINR(gst)}</td>
                      <td className="p-2.5 text-right font-bold">{formatINR(lineTotal)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
              <span className="text-body-sm text-light-on-surface-variant">
                Payment Mode: {invoiceOrder.paymentMethod}
              </span>
              <div className="text-right tabular-nums">
                <span className="text-body-sm text-light-on-surface-variant mr-2">Grand Total:</span>
                <span className="font-headline text-headline-md font-bold text-light-on-surface">
                  {formatINR(invoiceOrder.totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5-Star Review Modal */}
      {reviewModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleReviewSubmit}
            className="bg-white rounded border border-light-outline-variant shadow-xl max-w-md w-full p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Rate &amp; Review Product
              </h2>
              <button
                type="button"
                onClick={() => setReviewModal({ open: false, order: null, rating: 5, comment: '' })}
                className="text-light-on-surface-variant hover:text-light-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              {reviewModal.order?.items[0]?.title}
            </p>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((starVal) => (
                <button
                  key={starVal}
                  type="button"
                  onClick={() => setReviewModal((r) => ({ ...r, rating: starVal }))}
                  className={`p-1 ${
                    reviewModal.rating >= starVal
                      ? 'text-cart-orange'
                      : 'text-light-outline-variant'
                  }`}
                >
                  <Star className="w-7 h-7 fill-current" />
                </button>
              ))}
              <span className="ml-2 font-label text-label-md text-emerald-text font-bold">
                {reviewModal.rating} / 5 Stars
              </span>
            </div>

            <textarea
              rows={4}
              value={reviewModal.comment}
              onChange={(e) => setReviewModal((r) => ({ ...r, comment: e.target.value }))}
              placeholder="What did you like or dislike? How was the delivery & packaging?"
              className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
            />

            <div className="flex justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setReviewModal({ open: false, order: null, rating: 5, comment: '' })}
                className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-buy-orange text-white font-label text-label-lg font-bold"
              >
                SUBMIT REVIEW
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
