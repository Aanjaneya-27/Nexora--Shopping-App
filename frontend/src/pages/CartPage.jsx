import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, calcDiscountPercent, formatDeliveryDate } from '../utils/formatters';
import PriceDetailsCard from '../components/PriceDetailsCard';

export default function CartPage() {
  const {
    cart,
    savedForLater,
    updateCartQty,
    removeFromCart,
    saveForLater,
    moveToCart,
    removeSavedItem,
  } = useStore();
  const navigate = useNavigate();

  return (
    <main className="max-w-[1200px] w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start flex-1">
      {/* Left Column (8 cols) */}
      <section className="lg:col-span-8 flex flex-col gap-4">
        {/* Active Cart Card */}
        <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              My Cart ({cart.reduce((s, i) => s + i.qty, 0)})
            </h1>
            <Link to="/products" className="font-label text-label-md text-royal-blue hover:underline">
              Continue Shopping
            </Link>
          </div>

          {cart.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-blue-tint text-royal-blue flex items-center justify-center">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Your cart is empty!
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Add items to it now to enjoy festive deals and free delivery.
              </p>
              <Link
                to="/products"
                className="mt-2 px-7 py-2.5 rounded bg-royal-blue text-white font-label text-label-lg hover:bg-light-primary-dark"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <>
              <div className="divide-y divide-light-outline-variant">
                {cart.map((item) => {
                  const pct = calcDiscountPercent(item.price, item.mrp);
                  return (
                    <div
                      key={item.cartItemId}
                      className="p-5 flex flex-col sm:flex-row gap-4 justify-between"
                    >
                      <div className="flex gap-4">
                        <Link
                          to={`/product/${item.productId}`}
                          className="w-24 h-24 rounded border border-light-outline-variant bg-light-surface p-2 shrink-0 flex items-center justify-center"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain"
                          />
                        </Link>
                        <div className="flex flex-col gap-1.5">
                          <Link
                            to={`/product/${item.productId}`}
                            className="font-title text-title-md text-light-on-surface hover:text-royal-blue"
                          >
                            {item.title}
                          </Link>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {item.color} • {item.variant} | Seller: {item.seller}
                          </p>
                          <div className="flex items-baseline gap-2.5 tabular-nums pt-1">
                            <span className="font-title text-title-lg font-bold text-light-on-surface">
                              {formatINR(item.price * item.qty)}
                            </span>
                            {item.mrp > item.price && (
                              <>
                                <span className="font-body text-body-sm text-light-on-surface-variant line-through">
                                  {formatINR(item.mrp * item.qty)}
                                </span>
                                <span className="font-label text-label-md text-emerald-text font-bold">
                                  {pct}% Off
                                </span>
                              </>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-4 pt-2">
                            <div className="inline-flex items-center border border-light-outline-variant rounded overflow-hidden">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.cartItemId, -1)}
                                disabled={item.qty <= 1}
                                aria-label="Decrease quantity"
                                className="w-7 h-7 flex items-center justify-center bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-9 text-center font-label text-label-md text-light-on-surface tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.cartItemId, 1)}
                                disabled={item.qty >= 10}
                                aria-label="Increase quantity"
                                className="w-7 h-7 flex items-center justify-center bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => saveForLater(item.cartItemId)}
                              className="font-label text-label-md text-light-on-surface hover:text-royal-blue uppercase"
                            >
                              Save for Later
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.cartItemId)}
                              className="font-label text-label-md text-light-on-surface hover:text-error uppercase"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="text-left sm:text-right shrink-0">
                        <p className="font-body text-body-sm text-light-on-surface">
                          Delivery by <strong className="font-semibold">{formatDeliveryDate(1)}</strong>
                        </p>
                        <p className="font-label text-label-md text-emerald-text font-semibold">
                          Free Delivery
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-light-surface-container-low border-t border-light-outline-variant flex justify-end">
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="inline-flex items-center justify-center gap-2 px-10 py-3.5 rounded bg-buy-orange text-white font-label text-label-lg font-bold tracking-wide hover:opacity-95 transition-opacity shadow-sm"
                >
                  <span>PLACE ORDER</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Saved For Later Section */}
        {savedForLater.length > 0 && (
          <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-light-outline-variant">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Saved For Later ({savedForLater.length})
              </h2>
            </div>
            <div className="divide-y divide-light-outline-variant">
              {savedForLater.map((item) => (
                <div key={item.cartItemId} className="p-5 flex gap-4 items-start">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-contain rounded border border-light-outline-variant p-1.5 shrink-0"
                  />
                  <div className="flex flex-col gap-1 flex-1">
                    <Link
                      to={`/product/${item.productId}`}
                      className="font-title text-title-md text-light-on-surface hover:text-royal-blue"
                    >
                      {item.title}
                    </Link>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.color} • {item.variant}
                    </p>
                    <div className="flex items-baseline gap-2 tabular-nums pt-0.5">
                      <span className="font-title text-title-md font-bold">
                        {formatINR(item.price)}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant line-through">
                        {formatINR(item.mrp)}
                      </span>
                    </div>
                    <div className="flex items-center gap-5 pt-2">
                      <button
                        type="button"
                        onClick={() => moveToCart(item.cartItemId)}
                        className="font-label text-label-md text-royal-blue hover:underline uppercase"
                      >
                        Move to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSavedItem(item.cartItemId)}
                        className="font-label text-label-md text-light-on-surface-variant hover:text-error uppercase"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Right Column: Sticky Price Details (4 cols) */}
      {cart.length > 0 && (
        <div className="lg:col-span-4">
          <PriceDetailsCard items={cart} />
        </div>
      )}
    </main>
  );
}
