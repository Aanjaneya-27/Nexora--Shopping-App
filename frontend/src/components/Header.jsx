import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Heart,
  ChevronDown,
  Package,
  Store,
  User,
  LogOut,
  UserCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';
import BrandLogo from './BrandLogo';

export default function Header() {
  const { products, cartCount, wishlist, user, logoutUser } = useStore();
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const searchRef = useRef(null);
  const moreRef = useRef(null);
  const accountRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (location.pathname === '/products' && q !== null) {
      setQuery(q);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setDropdownOpen(false);
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.title.toLowerCase().includes(trimmed) ||
            p.brand.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed)
        )
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setDropdownOpen(false);
    navigate(`/products${trimmed ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-royal-blue border-b border-[#4338CA] shadow-sm no-print">
      <div className="max-w-[1360px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 md:gap-5">
        {/* Brand Logo */}
        <Link to="/" className="shrink-0 group">
          <BrandLogo variant="header" />
        </Link>

        {/* Central Search Bar with Instant Dropdown */}
        <div ref={searchRef} className="relative flex-1 min-w-[240px] max-w-xl order-3 md:order-2">
          <form onSubmit={handleSearchSubmit} role="search">
            <label className="relative flex items-center w-full">
              <span className="sr-only">Search for products, brands and more</span>
              <input
                type="search"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder="Search for products, brands and more"
                className="w-full rounded bg-light-surface pl-4 pr-11 py-2 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant border-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-warm-yellow"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-2.5 text-royal-blue hover:opacity-80 p-1"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
            </label>
          </form>

          {dropdownOpen && trimmed.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-light-surface rounded border border-light-outline-variant shadow-lg overflow-hidden z-50">
              {matches.length > 0 ? (
                <ul className="divide-y divide-light-outline-variant">
                  {matches.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-blue-tint/50 transition-colors"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.shortTitle}
                          className="w-10 h-10 object-contain rounded border border-light-outline-variant bg-white p-0.5 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-title text-title-sm text-light-on-surface truncate">
                            {item.title}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            in <span className="text-royal-blue font-medium">{item.category}</span>
                          </p>
                        </div>
                        <span className="font-title text-title-sm font-bold text-light-on-surface tabular-nums shrink-0">
                          {formatINR(item.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full text-left px-4 py-2.5 bg-light-surface-container-low text-royal-blue font-label text-label-md hover:bg-blue-tint flex items-center justify-between"
                    >
                      <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                      <Search className="w-4 h-4" />
                    </button>
                  </li>
                </ul>
              ) : (
                <div className="px-4 py-4 text-center text-body-md text-light-on-surface-variant">
                  No products found for &ldquo;{query.trim()}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Global Actions */}
        <nav className="flex items-center gap-4 md:gap-5 order-2 md:order-3 shrink-0" aria-label="Global actions">
          {user.isLoggedIn ? (
            <div ref={accountRef} className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-white text-royal-blue font-label text-label-lg hover:bg-blue-tint transition-colors duration-state-change"
              >
                <User className="w-4 h-4" />
                <span className="max-w-[96px] truncate">{user.name.split(' ')[0]}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {accountOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-52 bg-light-surface rounded border border-light-outline-variant shadow-lg py-1 z-50">
                  <div className="px-4 py-2 border-b border-light-outline-variant">
                    <p className="font-title text-title-sm text-light-on-surface truncate">{user.name}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{user.phone}</p>
                  </div>
                  <Link
                    to="/account"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-body-md text-light-on-surface hover:bg-blue-tint/50"
                  >
                    <UserCircle className="w-4 h-4 text-royal-blue" />
                    <span>My Profile</span>
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-body-md text-light-on-surface hover:bg-blue-tint/50"
                  >
                    <Package className="w-4 h-4 text-royal-blue" />
                    <span>My Orders</span>
                  </Link>
                  <Link
                    to="/products?wishlist=1"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center justify-between px-4 py-2 text-body-md text-light-on-surface hover:bg-blue-tint/50"
                  >
                    <span className="flex items-center gap-2.5">
                      <Heart className="w-4 h-4 text-royal-blue" />
                      <span>Wishlist</span>
                    </span>
                    <span className="px-1.5 py-0.5 rounded-full bg-blue-tint text-royal-blue text-label-sm font-bold tabular-nums">
                      {wishlist.length}
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      logoutUser();
                      navigate('/login?loggedOut=1');
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-body-md text-error hover:bg-red-50 border-t border-light-outline-variant"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              state={{ from: location.pathname + location.search }}
              className="px-5 py-1.5 rounded-sm bg-white text-royal-blue font-label text-label-lg hover:bg-blue-tint transition-colors duration-state-change"
            >
              Login
            </Link>
          )}

          <Link
            to="/seller"
            className="hidden lg:inline-flex items-center gap-1.5 font-label text-label-lg text-white hover:underline"
          >
            <Store className="w-4 h-4" />
            <span>Become a Seller</span>
          </Link>

          {/* Wishlist Quick Badge */}
          <Link
            to="/products?wishlist=1"
            className="relative inline-flex items-center gap-1.5 font-label text-label-lg text-white hover:opacity-90"
            aria-label={`Wishlist with ${wishlist.length} items`}
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            <span className="hidden xl:inline">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-white text-royal-blue font-label text-label-sm font-bold tabular-nums">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* More Dropdown */}
          <div ref={moreRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              className="inline-flex items-center gap-1 font-label text-label-lg text-white hover:opacity-90"
            >
              <span>More</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-48 bg-light-surface rounded border border-light-outline-variant shadow-lg py-1 z-50">
                <Link
                  to="/orders"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-body-md text-light-on-surface hover:bg-blue-tint/50"
                >
                  <Package className="w-4 h-4 text-royal-blue" />
                  <span>Track Orders</span>
                </Link>
                <Link
                  to="/seller"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-body-md text-light-on-surface hover:bg-blue-tint/50"
                >
                  <Store className="w-4 h-4 text-royal-blue" />
                  <span>Seller Dashboard</span>
                </Link>
                <Link
                  to="/products"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-body-md text-light-on-surface hover:bg-blue-tint/50"
                >
                  <Search className="w-4 h-4 text-royal-blue" />
                  <span>All Products</span>
                </Link>
              </div>
            )}
          </div>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-1.5 font-label text-label-lg text-white hover:opacity-90"
            aria-label={`Cart with ${cartCount} items`}
          >
            <ShoppingCart className="w-5 h-5 fill-current" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-warm-yellow text-light-on-background font-label text-label-sm font-bold tabular-nums">
              {cartCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
