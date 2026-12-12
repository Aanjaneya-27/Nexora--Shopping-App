import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Package,
  Heart,
  MapPin,
  LogOut,
  Eye,
  EyeOff,
  CheckCircle2,
  UserCheck,
  Store,
  ShoppingCart,
  Sparkles,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import BrandLogo from '../components/BrandLogo';

export default function AuthPage({ defaultTab = 'signin' }) {
  const {
    user,
    loginUser,
    logoutUser,
    addresses,
    addAddress,
    orders,
    wishlist,
    cartCount,
    showToast,
  } = useStore();

  const location = useLocation();
  const navigate = useNavigate();
  const redirectFrom = location.state?.from || '/';
  const justLoggedOut = new URLSearchParams(location.search).get('loggedOut') === '1';

  const [mode, setMode] = useState(defaultTab);
  const [showPassword, setShowPassword] = useState(false);

  // Sign-In / Sign-Up Form State
  const [identifier, setIdentifier] = useState('aarav.sharma@nexora.in');
  const [password, setPassword] = useState('••••••••');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  // Logged-in Profile Edit State
  const [profileName, setProfileName] = useState(user.name || '');
  const [profilePhone, setProfilePhone] = useState(user.phone || '');
  const [profileEmail, setProfileEmail] = useState(user.email || '');
  const [showAddrForm, setShowAddrForm] = useState(false);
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

  useEffect(() => {
    setProfileName(user.name || '');
    setProfilePhone(user.phone || '');
    setProfileEmail(user.email || '');
  }, [user]);

  const handleSignIn = (e) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim() || !password.trim()) {
      setError('Please enter your email or mobile number and password.');
      return;
    }
    const isEmail = identifier.includes('@');
    loginUser({
      name: isEmail ? identifier.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Aarav Sharma',
      email: isEmail ? identifier.trim() : user.email || 'shopper@nexora.in',
      phone: !isEmail ? identifier.trim() : user.phone || '+91 98765 43210',
    });
    if (redirectFrom && redirectFrom !== '/login' && redirectFrom !== '/account') {
      navigate(redirectFrom, { replace: true });
    }
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !phone.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields to create your Nexora account.');
      return;
    }
    loginUser({ name: fullName, phone, email });
    if (redirectFrom && redirectFrom !== '/login' && redirectFrom !== '/account') {
      navigate(redirectFrom, { replace: true });
    }
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!profileName.trim() || !profilePhone.trim()) {
      showToast('Name and phone number cannot be empty', 'info');
      return;
    }
    loginUser({ name: profileName, phone: profilePhone, email: profileEmail });
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login?loggedOut=1', { replace: true });
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!newAddr.name.trim() || !newAddr.pincode.trim() || !newAddr.addressLine.trim() || !newAddr.city.trim()) {
      showToast('Please complete all required address fields', 'info');
      return;
    }
    addAddress(newAddr);
    setShowAddrForm(false);
    setNewAddr({
      name: user.name || '',
      phone: user.phone || '',
      pincode: '',
      locality: '',
      addressLine: '',
      city: '',
      state: 'Karnataka',
      type: 'HOME',
    });
  };

  // ==================== LOGGED-IN ACCOUNT & LOGOUT PAGE ====================
  if (user.isLoggedIn) {
    const initials = (user.name || 'FM')
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <main className="max-w-[1200px] w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start flex-1">
        {/* Left Account Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-light-surface rounded border border-light-outline-variant p-5 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-royal-blue text-white font-headline text-headline-md font-bold flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="font-body text-body-sm text-light-on-surface-variant">Hello,</p>
              <h1 className="font-headline text-title-lg font-bold text-light-on-surface truncate">
                {user.name}
              </h1>
              <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-promo-tint text-royal-blue font-label text-label-sm font-bold">
                <Sparkles className="w-3 h-3" /> Nexora Plus Member
              </span>
            </div>
          </div>

          <nav
            aria-label="Account navigation"
            className="bg-light-surface rounded border border-light-outline-variant shadow-sm divide-y divide-light-outline-variant overflow-hidden"
          >
            <Link
              to="/orders"
              className="flex items-center justify-between px-5 py-3.5 hover:bg-blue-tint/50 transition-colors"
            >
              <span className="flex items-center gap-3 font-title text-title-sm text-light-on-surface">
                <Package className="w-4 h-4 text-royal-blue" />
                <span>My Orders</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-tint text-royal-blue font-label text-label-sm font-bold tabular-nums">
                {orders.length}
              </span>
            </Link>

            <Link
              to="/products?wishlist=1"
              className="flex items-center justify-between px-5 py-3.5 hover:bg-blue-tint/50 transition-colors"
            >
              <span className="flex items-center gap-3 font-title text-title-sm text-light-on-surface">
                <Heart className="w-4 h-4 text-royal-blue" />
                <span>My Wishlist</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-tint text-royal-blue font-label text-label-sm font-bold tabular-nums">
                {wishlist.length}
              </span>
            </Link>

            <Link
              to="/cart"
              className="flex items-center justify-between px-5 py-3.5 hover:bg-blue-tint/50 transition-colors"
            >
              <span className="flex items-center gap-3 font-title text-title-sm text-light-on-surface">
                <ShoppingCart className="w-4 h-4 text-royal-blue" />
                <span>My Cart</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-tint text-royal-blue font-label text-label-sm font-bold tabular-nums">
                {cartCount}
              </span>
            </Link>

            <Link
              to="/seller"
              className="flex items-center justify-between px-5 py-3.5 hover:bg-blue-tint/50 transition-colors"
            >
              <span className="flex items-center gap-3 font-title text-title-sm text-light-on-surface">
                <Store className="w-4 h-4 text-royal-blue" />
                <span>Seller Dashboard</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-5 py-3.5 text-left font-title text-title-sm text-error hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout / Sign Out</span>
            </button>
          </nav>
        </aside>

        {/* Right Profile & Addresses Panel */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          {/* Personal Information Form */}
          <div className="bg-light-surface rounded border border-light-outline-variant p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-outline-variant">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-royal-blue" />
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Personal Information
                </h2>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded border border-error/40 text-error font-label text-label-md hover:bg-red-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            <form onSubmit={handleProfileSave} className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Full Name
                </span>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Mobile Number
                </span>
                <input
                  type="tel"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Email Address
                </span>
                <input
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                />
              </label>

              <div className="sm:col-span-2 flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded bg-royal-blue text-white font-label text-label-lg font-bold hover:bg-light-primary-dark"
                >
                  SAVE PROFILE CHANGES
                </button>
              </div>
            </form>
          </div>

          {/* Saved Delivery Addresses */}
          <div className="bg-light-surface rounded border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-royal-blue" />
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Saved Addresses ({addresses.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAddrForm((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded border border-royal-blue text-royal-blue font-label text-label-md hover:bg-blue-tint"
              >
                <Plus className="w-4 h-4" />
                <span>{showAddrForm ? 'Cancel' : 'Add Address'}</span>
              </button>
            </div>

            {showAddrForm && (
              <form
                onSubmit={handleSaveAddress}
                className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={newAddr.name}
                  onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md bg-white"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={newAddr.phone}
                  onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md bg-white"
                />
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="6-Digit Pincode *"
                  value={newAddr.pincode}
                  onChange={(e) =>
                    setNewAddr({
                      ...newAddr,
                      pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                    })
                  }
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md bg-white tabular-nums"
                />
                <input
                  type="text"
                  placeholder="City *"
                  required
                  value={newAddr.city}
                  onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 text-body-md bg-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Street Address & Landmark *"
                  value={newAddr.addressLine}
                  onChange={(e) => setNewAddr({ ...newAddr, addressLine: e.target.value })}
                  className="sm:col-span-2 rounded border border-light-outline-variant px-3 py-2 text-body-md bg-white"
                />
                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded bg-buy-orange text-white font-label text-label-md font-bold"
                  >
                    SAVE ADDRESS
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 gap-3">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-4 rounded border border-light-outline-variant flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm uppercase text-light-on-surface-variant">
                      {addr.type}
                    </span>
                    <strong className="font-title text-title-sm text-light-on-surface">
                      {addr.name}
                    </strong>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {addr.phone}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {addr.addressLine}, {addr.locality ? `${addr.locality}, ` : ''}
                    {addr.city}, {addr.state} - <strong className="text-light-on-surface">{addr.pincode}</strong>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  // ==================== LOGGED-OUT SIGN IN / REGISTER PAGE ====================
  return (
    <main className="max-w-[960px] w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center gap-4">
      {justLoggedOut && (
        <div className="bg-success-tint border border-emerald-green/30 rounded px-4 py-3 flex items-center gap-2.5 text-emerald-text font-body text-body-md font-medium">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>You have been logged out securely. Sign back in anytime to view orders &amp; saved carts.</span>
        </div>
      )}

      <div className="bg-light-surface rounded-md border border-light-outline-variant shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Deep Indigo Panel */}
        <div className="md:col-span-5 bg-royal-blue text-white p-7 md:p-8 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5">
            <BrandLogo variant="auth" subtitle="Trusted Retail Store" />
            <div>
              <h1 className="font-headline text-headline-lg font-bold mb-2">
                {mode === 'signin' ? 'Welcome Back' : 'Create Your Account'}
              </h1>
              <p className="font-body text-body-md text-white/85 leading-relaxed">
                {mode === 'signin'
                  ? 'Sign in to access your Orders, Wishlist, Saved Addresses & Personalized Deals.'
                  : 'Join Nexora Plus for express delivery, instant bank discounts & easy returns.'}
              </p>
            </div>
          </div>

          <ul className="flex flex-col gap-3 text-body-sm text-white/90 border-t border-white/15 pt-5">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-warm-yellow shrink-0" />
              <span>Real-time order tracking &amp; GST invoices</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-warm-yellow shrink-0" />
              <span>Sync cart &amp; wishlist across sessions</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-warm-yellow shrink-0" />
              <span>100% secure UPI, Card &amp; COD checkout</span>
            </li>
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-7 md:p-8 flex flex-col justify-between gap-6">
          {/* Tabs */}
          <div>
            <div className="flex border-b border-light-outline-variant mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                }}
                className={`pb-3 px-4 font-label text-label-lg border-b-2 transition-colors ${
                  mode === 'signin'
                    ? 'border-royal-blue text-royal-blue font-bold'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
                className={`pb-3 px-4 font-label text-label-lg border-b-2 transition-colors ${
                  mode === 'signup'
                    ? 'border-royal-blue text-royal-blue font-bold'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Create Account
              </button>
            </div>

            {mode === 'signin' ? (
              <form onSubmit={handleSignIn} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Email or Mobile Number
                  </span>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. aarav.sharma@nexora.in or +91 9876543210"
                    className="w-full rounded border border-light-outline-variant px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Password
                  </span>
                  <div className="relative flex items-center">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded border border-light-outline-variant pl-3.5 pr-10 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </label>

                {error && <p className="text-body-sm text-error font-medium">{error}</p>}

                <button
                  type="submit"
                  className="mt-1 w-full py-3 rounded bg-buy-orange text-white font-label text-label-lg font-bold tracking-wide hover:opacity-95 shadow-sm"
                >
                  SIGN IN TO NEXORA
                </button>

                <div className="flex items-center justify-between pt-2 text-body-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setIdentifier('aarav.sharma@nexora.in');
                      setPassword('nexora123');
                    }}
                    className="text-royal-blue font-semibold hover:underline"
                  >
                    Fill Demo Credentials
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className="text-light-on-surface-variant hover:text-royal-blue"
                  >
                    New to Nexora? <strong className="text-royal-blue">Sign up</strong>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="flex flex-col gap-3.5">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Full Name
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Nair"
                    className="w-full rounded border border-light-outline-variant px-3.5 py-2 text-body-md focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Mobile Number
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded border border-light-outline-variant px-3.5 py-2 text-body-md tabular-nums focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@example.in"
                      className="w-full rounded border border-light-outline-variant px-3.5 py-2 text-body-md focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Create Password
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded border border-light-outline-variant px-3.5 py-2 text-body-md focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
                  />
                </label>

                {error && <p className="text-body-sm text-error font-medium">{error}</p>}

                <button
                  type="submit"
                  className="mt-1 w-full py-3 rounded bg-buy-orange text-white font-label text-label-lg font-bold tracking-wide hover:opacity-95 shadow-sm"
                >
                  CREATE NEXORA ACCOUNT
                </button>
              </form>
            )}
          </div>

          <p className="text-body-sm text-light-on-surface-variant flex items-center gap-1.5 border-t border-light-outline-variant pt-4">
            <ShieldCheck className="w-4 h-4 text-emerald-text shrink-0" />
            <span>
              By continuing, you agree to Nexora&apos;s Terms of Use and Privacy Policy.
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
