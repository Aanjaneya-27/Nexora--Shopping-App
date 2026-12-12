import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  Lock,
  Plus,
  Minus,
  QrCode,
  CreditCard,
  Landmark,
  Banknote,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, calcDiscountPercent, formatDeliveryDate } from '../utils/formatters';
import PriceDetailsCard from '../components/PriceDetailsCard';

export default function CheckoutPage() {
  const {
    cart,
    user,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    addAddress,
    updateCartQty,
    removeFromCart,
    saveForLater,
    placeOrder,
    showToast,
  } = useStore();

  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(user.isLoggedIn ? 3 : 1);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);

  const [newAddr, setNewAddr] = useState({
    name: user.name || '',
    phone: user.phone || '',
    pincode: '',
    locality: '',
    addressLine: '',
    city: '',
    state: 'Karnataka',
    type: 'HOME',
  });

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('aarav@okaxis');
  const [upiVerified, setUpiVerified] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <main className="max-w-[1200px] w-full mx-auto px-4 py-12 flex-1">
        <div className="bg-light-surface rounded border border-light-outline-variant p-10 text-center flex flex-col items-center gap-3">
          <h1 className="font-headline text-headline-md text-light-on-surface">
            No items in your checkout cart
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Add products to your cart before proceeding to checkout.
          </p>
          <Link
            to="/products"
            className="mt-2 px-6 py-2.5 rounded bg-royal-blue text-white font-label text-label-lg"
          >
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!newAddr.name.trim() || !newAddr.pincode.trim() || !newAddr.addressLine.trim() || !newAddr.city.trim()) {
      showToast('Please fill all required address fields', 'info');
      return;
    }
    addAddress(newAddr);
    setShowNewAddressForm(false);
    setActiveStep(3);
  };

  const handleCompletePayment = () => {
    if (!user.isLoggedIn) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    if (!selectedAddress) {
      setActiveStep(2);
      showToast('Please select a delivery address', 'info');
      return;
    }

    let paymentLabel = 'Cash on Delivery';
    if (paymentMethod === 'upi') paymentLabel = `UPI (${upiId || 'QR Scan'})`;
    else if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 12) {
        showToast('Enter a valid card number (12-16 digits) or choose UPI/COD', 'info');
        return;
      }
      paymentLabel = `Card ending ${cardNumber.slice(-4)}`;
    } else if (paymentMethod === 'netbanking') {
      paymentLabel = `Net Banking (${selectedBank})`;
    }

    const order = placeOrder({
      items: cart,
      address: selectedAddress,
      paymentMethod: paymentLabel,
    });
    navigate(`/order/${order.id}`);
  };

  return (
    <main className="max-w-[1200px] w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start flex-1">
      {/* Left Column: 4-Step Vertical Accordion Stepper (8 cols) */}
      <section className="lg:col-span-8 flex flex-col gap-4" aria-label="Checkout steps">
        {/* Step 1: Login */}
        <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
          {activeStep === 1 ? (
            <div>
              <div className="bg-royal-blue px-4 py-3 flex items-center gap-3 text-white">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-white text-royal-blue font-label text-label-md font-bold">
                  1
                </span>
                <h2 className="font-label text-label-lg uppercase tracking-wide">
                  Login or Signup
                </h2>
              </div>
              <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                {user.isLoggedIn ? (
                  <div>
                    <p className="font-body text-body-md text-light-on-surface">
                      Logged in as <strong>{user.name}</strong> ({user.phone})
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Order confirmation &amp; GST invoice will be sent to {user.email}.
                    </p>
                  </div>
                ) : (
                  <p className="font-body text-body-md text-light-on-surface">
                    Sign in to place your order and track delivery updates.
                  </p>
                )}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/login', { state: { from: '/checkout' } })}
                    className="px-4 py-2 rounded border border-light-outline-variant text-royal-blue font-label text-label-md hover:bg-blue-tint"
                  >
                    {user.isLoggedIn ? 'Manage / Switch Account' : 'Login Now'}
                  </button>
                  {user.isLoggedIn && (
                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="px-6 py-2.5 rounded bg-buy-orange text-white font-label text-label-lg font-bold"
                    >
                      CONTINUE CHECKOUT
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-blue-tint text-royal-blue font-label text-label-md font-bold shrink-0">
                  1
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-label text-label-lg uppercase tracking-wide text-light-on-surface-variant">
                      Login
                    </span>
                    <Check className="w-4 h-4 text-royal-blue" />
                  </div>
                  <p className="font-body text-body-md text-light-on-surface">
                    <strong className="font-semibold">{user.name}</strong>{' '}
                    <span className="text-light-on-surface-variant tabular-nums">{user.phone}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className="px-4 py-1.5 rounded border border-light-outline-variant bg-light-surface text-royal-blue font-label text-label-md hover:bg-blue-tint"
              >
                CHANGE
              </button>
            </div>
          )}
        </div>

        {/* Step 2: Delivery Address */}
        <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
          {activeStep === 2 ? (
            <div>
              <div className="bg-royal-blue px-4 py-3 flex items-center gap-3 text-white">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-white text-royal-blue font-label text-label-md font-bold">
                  2
                </span>
                <h2 className="font-label text-label-lg uppercase tracking-wide">
                  Delivery Address
                </h2>
              </div>

              <div className="divide-y divide-light-outline-variant">
                {addresses.map((addr) => {
                  const isSelected = selectedAddressId === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`p-4 cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-tint/40' : 'hover:bg-light-surface-container-low'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <label className="flex items-start gap-3 cursor-pointer flex-1">
                          <input
                            type="radio"
                            name="delivery-address"
                            checked={isSelected}
                            onChange={() => setSelectedAddressId(addr.id)}
                            className="mt-1 text-royal-blue focus:ring-royal-blue"
                          />
                          <div className="flex flex-col gap-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <strong className="font-title text-title-sm text-light-on-surface">
                                {addr.name}
                              </strong>
                              <span className="px-2 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant uppercase">
                                {addr.type}
                              </span>
                              <span className="font-body text-body-sm text-light-on-surface tabular-nums font-medium">
                                {addr.phone}
                              </span>
                            </div>
                            <p className="font-body text-body-md text-light-on-surface">
                              {addr.addressLine}, {addr.locality}, {addr.city}, {addr.state} -{' '}
                              <strong className="tabular-nums">{addr.pincode}</strong>
                            </p>
                          </div>
                        </label>
                      </div>

                      {isSelected && (
                        <div className="pl-7 pt-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveStep(3);
                            }}
                            className="px-6 py-2.5 rounded bg-buy-orange text-white font-label text-label-lg font-bold"
                          >
                            DELIVER HERE
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Add New Address Toggle / Form */}
                <div className="p-4">
                  {!showNewAddressForm ? (
                    <button
                      type="button"
                      onClick={() => setShowNewAddressForm(true)}
                      className="inline-flex items-center gap-2 font-label text-label-lg text-royal-blue hover:underline"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add a new address</span>
                    </button>
                  ) : (
                    <form onSubmit={handleSaveAddress} className="flex flex-col gap-3">
                      <h3 className="font-label text-label-lg text-royal-blue uppercase">
                        Add a New Address
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Full Name *"
                          value={newAddr.name}
                          onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                          className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
                        />
                        <input
                          type="tel"
                          required
                          placeholder="10-digit Mobile Number *"
                          value={newAddr.phone}
                          onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                          className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
                        />
                        <input
                          type="text"
                          required
                          maxLength={6}
                          placeholder="Pincode *"
                          value={newAddr.pincode}
                          onChange={(e) =>
                            setNewAddr({
                              ...newAddr,
                              pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                            })
                          }
                          className="rounded border border-light-outline-variant px-3 py-2 text-body-md tabular-nums"
                        />
                        <input
                          type="text"
                          placeholder="Locality / Area"
                          value={newAddr.locality}
                          onChange={(e) => setNewAddr({ ...newAddr, locality: e.target.value })}
                          className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
                        />
                        <textarea
                          required
                          rows={2}
                          placeholder="Address (Area and Street) *"
                          value={newAddr.addressLine}
                          onChange={(e) =>
                            setNewAddr({ ...newAddr, addressLine: e.target.value })
                          }
                          className="sm:col-span-2 rounded border border-light-outline-variant px-3 py-2 text-body-md"
                        />
                        <input
                          type="text"
                          required
                          placeholder="City / District *"
                          value={newAddr.city}
                          onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                          className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
                        />
                        <select
                          value={newAddr.state}
                          onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                          className="rounded border border-light-outline-variant px-3 py-2 text-body-md bg-white"
                        >
                          <option>Karnataka</option>
                          <option>Maharashtra</option>
                          <option>Delhi NCR</option>
                          <option>Tamil Nadu</option>
                          <option>Telangana</option>
                          <option>Gujarat</option>
                          <option>West Bengal</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-4 pt-1">
                        <span className="font-label text-label-md text-light-on-surface-variant">
                          Address Type:
                        </span>
                        {['HOME', 'WORK'].map((type) => (
                          <label key={type} className="inline-flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="radio"
                              name="addr-type"
                              checked={newAddr.type === type}
                              onChange={() => setNewAddr({ ...newAddr, type })}
                              className="text-royal-blue"
                            />
                            <span className="font-label text-label-md">{type}</span>
                          </label>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded bg-buy-orange text-white font-label text-label-lg font-bold"
                        >
                          SAVE AND DELIVER HERE
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowNewAddressForm(false)}
                          className="px-4 py-2.5 font-label text-label-md text-royal-blue hover:underline"
                        >
                          CANCEL
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-blue-tint text-royal-blue font-label text-label-md font-bold shrink-0">
                  2
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-label text-label-lg uppercase tracking-wide text-light-on-surface-variant">
                      Delivery Address
                    </span>
                    <Check className="w-4 h-4 text-royal-blue" />
                  </div>
                  {selectedAddress && (
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="font-semibold text-body-md text-light-on-surface">
                        {selectedAddress.name}
                      </strong>
                      <span className="px-2 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant uppercase">
                        {selectedAddress.type}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        {selectedAddress.addressLine}, {selectedAddress.city} -{' '}
                        {selectedAddress.pincode}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className="px-4 py-1.5 rounded border border-light-outline-variant bg-light-surface text-royal-blue font-label text-label-md hover:bg-blue-tint"
              >
                CHANGE
              </button>
            </div>
          )}
        </div>

        {/* Step 3: Order Summary */}
        <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
          {activeStep === 3 ? (
            <div>
              <div className="bg-royal-blue px-4 py-3 flex items-center gap-3 text-white">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-white text-royal-blue font-label text-label-md font-bold">
                  3
                </span>
                <h2 className="font-label text-label-lg uppercase tracking-wide">
                  Order Summary
                </h2>
              </div>

              <div className="divide-y divide-light-outline-variant">
                {cart.map((item) => {
                  const pct = calcDiscountPercent(item.price, item.mrp);
                  return (
                    <div
                      key={item.cartItemId}
                      className="p-4 flex flex-col sm:flex-row gap-4 justify-between"
                    >
                      <div className="flex gap-4">
                        <div className="w-24 h-24 rounded border border-light-outline-variant bg-light-surface p-2 shrink-0 flex items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <h3 className="font-title text-title-md text-light-on-surface">
                            {item.title}
                          </h3>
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

              <div className="px-4 py-3 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Order confirmation will be sent to <strong>{user.email}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setActiveStep(4)}
                  className="px-8 py-3 rounded bg-buy-orange text-white font-label text-label-lg font-bold tracking-wide hover:opacity-95"
                >
                  CONTINUE
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-blue-tint text-royal-blue font-label text-label-md font-bold shrink-0">
                  3
                </span>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-label text-label-lg uppercase tracking-wide text-light-on-surface-variant">
                      Order Summary
                    </span>
                    {activeStep > 3 && <Check className="w-4 h-4 text-royal-blue" />}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface">
                    {cart.reduce((s, i) => s + i.qty, 0)} items •{' '}
                    <strong className="tabular-nums">{formatINR(totalAmount)}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveStep(3)}
                className="px-4 py-1.5 rounded border border-light-outline-variant bg-light-surface text-royal-blue font-label text-label-md hover:bg-blue-tint"
              >
                CHANGE
              </button>
            </div>
          )}
        </div>

        {/* Step 4: Payment Options */}
        <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm overflow-hidden">
          <div
            onClick={() => activeStep !== 4 && setActiveStep(4)}
            className={`px-4 py-3 flex items-center justify-between cursor-pointer ${
              activeStep === 4
                ? 'bg-royal-blue text-white'
                : 'bg-light-surface text-light-on-surface-variant'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center justify-center w-6 h-6 rounded-sm font-label text-label-md font-bold ${
                  activeStep === 4
                    ? 'bg-white text-royal-blue'
                    : 'bg-blue-tint text-royal-blue'
                }`}
              >
                4
              </span>
              <h2 className="font-label text-label-lg uppercase tracking-wide">
                Payment Options
              </h2>
            </div>
            {activeStep !== 4 && (
              <span className="font-label text-label-md text-royal-blue">SELECT</span>
            )}
          </div>

          {activeStep === 4 && (
            <div>
              <div className="divide-y divide-light-outline-variant">
                {/* UPI */}
                <div className={`p-4 ${paymentMethod === 'upi' ? 'bg-blue-tint/40' : ''}`}>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment-method"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="text-royal-blue focus:ring-royal-blue"
                    />
                    <QrCode className="w-5 h-5 text-royal-blue" />
                    <span className="font-title text-title-sm text-light-on-surface font-semibold">
                      UPI (Google Pay, PhonePe, Paytm, BHIM QR)
                    </span>
                  </label>
                  {paymentMethod === 'upi' && (
                    <div className="mt-3 pl-7 flex flex-col sm:flex-row gap-4 items-start">
                      <div className="p-3 rounded border border-light-outline-variant bg-white flex flex-col items-center gap-1.5 shrink-0">
                        <div className="w-24 h-24 bg-[#F8F9FA] border border-dashed border-light-outline-variant rounded flex items-center justify-center">
                          <QrCode className="w-16 h-16 text-light-on-surface" />
                        </div>
                        <span className="font-mono text-label-sm text-light-on-surface-variant">
                          Scan with any UPI App
                        </span>
                      </div>
                      <div className="flex flex-col gap-2.5 flex-1">
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          Or enter your UPI ID to receive a collect request instantly:
                        </p>
                        <div className="flex flex-wrap items-center gap-2 max-w-md">
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => {
                              setUpiId(e.target.value);
                              setUpiVerified(false);
                            }}
                            placeholder="Enter UPI ID (e.g. aarav@okaxis)"
                            className="flex-1 rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (upiId.includes('@')) {
                                setUpiVerified(true);
                                showToast('UPI ID verified successfully');
                              } else {
                                showToast('Enter a valid UPI ID with @', 'info');
                              }
                            }}
                            className="px-4 py-2 rounded border border-royal-blue text-royal-blue font-label text-label-md hover:bg-blue-tint"
                          >
                            {upiVerified ? 'VERIFIED ✓' : 'VERIFY'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card */}
                <div className={`p-4 ${paymentMethod === 'card' ? 'bg-blue-tint/40' : ''}`}>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment-method"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="text-royal-blue focus:ring-royal-blue"
                    />
                    <CreditCard className="w-5 h-5 text-royal-blue" />
                    <span className="font-title text-title-sm text-light-on-surface font-semibold">
                      Credit / Debit / ATM Card
                    </span>
                  </label>
                  {paymentMethod === 'card' && (
                    <div className="mt-3 pl-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(e.target.value.replace(/[^\d\s]/g, '').slice(0, 19))
                        }
                        placeholder="Card Number (16 digits)"
                        className="sm:col-span-2 rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md tabular-nums"
                      />
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                        placeholder="MM / YY"
                        className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md tabular-nums"
                      />
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) =>
                          setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                        }
                        placeholder="CVV"
                        maxLength={4}
                        className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md tabular-nums"
                      />
                    </div>
                  )}
                </div>

                {/* Net Banking */}
                <div className={`p-4 ${paymentMethod === 'netbanking' ? 'bg-blue-tint/40' : ''}`}>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment-method"
                      value="netbanking"
                      checked={paymentMethod === 'netbanking'}
                      onChange={() => setPaymentMethod('netbanking')}
                      className="text-royal-blue focus:ring-royal-blue"
                    />
                    <Landmark className="w-5 h-5 text-royal-blue" />
                    <span className="font-title text-title-sm text-light-on-surface font-semibold">
                      Net Banking
                    </span>
                  </label>
                  {paymentMethod === 'netbanking' && (
                    <div className="mt-3 pl-7 flex flex-wrap gap-2">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra'].map(
                        (bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => setSelectedBank(bank)}
                            className={`px-3 py-1.5 rounded border text-body-sm font-medium ${
                              selectedBank === bank
                                ? 'border-royal-blue bg-white text-royal-blue font-semibold'
                                : 'border-light-outline-variant bg-white text-light-on-surface'
                            }`}
                          >
                            {bank}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>

                {/* Cash on Delivery */}
                <div className={`p-4 ${paymentMethod === 'cod' ? 'bg-blue-tint/40' : ''}`}>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment-method"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="text-royal-blue focus:ring-royal-blue"
                    />
                    <Banknote className="w-5 h-5 text-emerald-text" />
                    <span className="font-title text-title-sm text-light-on-surface font-semibold">
                      Cash on Delivery (Pay at doorstep via Cash / UPI)
                    </span>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-body-sm text-emerald-text font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  100% Secure Encrypted Transaction
                </span>
                <button
                  type="button"
                  onClick={handleCompletePayment}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded bg-buy-orange text-white hover:opacity-95 transition-opacity font-label text-label-lg font-bold tracking-wide tabular-nums shadow-sm"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {paymentMethod === 'cod'
                      ? `CONFIRM ORDER (${formatINR(totalAmount)})`
                      : `PAY ${formatINR(totalAmount)}`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Right Column: Sticky Price Details (4 cols) */}
      <div className="lg:col-span-4">
        <PriceDetailsCard items={cart} />
      </div>
    </main>
  );
}
