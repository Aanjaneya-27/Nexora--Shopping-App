import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export default function PriceDetailsCard({ items }) {
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const totalMrp = items.reduce((sum, item) => sum + item.mrp * item.qty, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalDiscount = Math.max(0, totalMrp - totalAmount);

  return (
    <aside className="lg:sticky lg:top-20 flex flex-col gap-3" aria-label="Price details">
      <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-light-outline-variant">
          <h2 className="font-title text-title-sm uppercase tracking-wider text-light-on-surface-variant font-bold">
            PRICE DETAILS
          </h2>
        </div>

        <div className="p-5 flex flex-col gap-3.5 font-body text-body-md tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-light-on-surface">
              Price ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </span>
            <span className="text-light-on-surface">{formatINR(totalMrp)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-light-on-surface">Discount</span>
            <span className="text-emerald-text font-semibold">- {formatINR(totalDiscount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-light-on-surface">Delivery Charges</span>
            <span className="text-emerald-text font-semibold">FREE</span>
          </div>

          <div className="border-t border-dashed border-light-outline-variant pt-3.5 mt-1 flex items-center justify-between font-title text-title-lg font-bold text-light-on-surface">
            <span>Total Amount</span>
            <span>{formatINR(totalAmount)}</span>
          </div>
        </div>

        <div className="px-5 py-3 bg-success-tint border-t border-light-outline-variant">
          <p className="font-label text-label-lg text-emerald-text font-semibold tabular-nums">
            You will save {formatINR(totalDiscount)} on this order.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 px-2 text-body-sm text-light-on-surface-variant">
        <ShieldCheck className="w-6 h-6 text-light-on-surface-variant shrink-0" />
        <span>
          Safe and Secure Payments. Easy returns. 100% Authentic products.
        </span>
      </div>
    </aside>
  );
}
