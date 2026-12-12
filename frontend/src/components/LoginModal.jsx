import React, { useState, useEffect } from 'react';
import { X, Zap, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function LoginModal() {
  const { loginModalOpen, setLoginModalOpen, user, loginUser } = useStore();
  const [name, setName] = useState(user.name || 'Aarav Sharma');
  const [phone, setPhone] = useState(user.phone || '+91 98765 43210');
  const [email, setEmail] = useState(user.email || 'aarav.sharma@nexora.in');
  const [error, setError] = useState('');

  useEffect(() => {
    if (loginModalOpen) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setEmail(user.email || '');
      setError('');
    }
  }, [loginModalOpen, user]);

  if (!loginModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and mobile number.');
      return;
    }
    loginUser({ name, phone, email });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="bg-light-surface rounded overflow-hidden shadow-xl max-w-2xl w-full grid grid-cols-1 md:grid-cols-5 relative">
        <button
          type="button"
          onClick={() => setLoginModalOpen(false)}
          aria-label="Close login modal"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Royal Blue Branding Panel */}
        <div className="md:col-span-2 bg-royal-blue text-white p-7 flex flex-col justify-between gap-6">
          <div>
            <h2 id="login-modal-title" className="font-headline text-headline-lg font-bold mb-2">
              {user.isLoggedIn ? 'Switch Account' : 'Login'}
            </h2>
            <p className="font-body text-body-md text-white/90">
              Get access to your Orders, Wishlist and Personalized Recommendations.
            </p>
          </div>
          <div className="flex items-center gap-2 text-body-sm text-white/90 pt-4 border-t border-white/20">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-warm-yellow text-light-on-background">
              <Zap className="w-4 h-4 fill-current" />
            </span>
            <span className="font-semibold">Nexora Plus Member Benefits</span>
          </div>
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} className="md:col-span-3 p-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface-variant">Full Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface-variant">Mobile Number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface-variant">Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@example.in"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue"
              />
            </label>

            {error && <p className="text-body-sm text-error font-medium">{error}</p>}

            <p className="text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-text shrink-0" />
              <span>Instant demo sign-in persisted locally in your browser.</span>
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded bg-buy-orange text-white font-label text-label-lg font-bold tracking-wide hover:opacity-95 transition-opacity"
          >
            CONTINUE TO NEXORA
          </button>
        </form>
      </div>
    </div>
  );
}
