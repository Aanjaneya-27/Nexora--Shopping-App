import React, { useState, useMemo, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/mockProducts';
import { formatINR } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import CategoryStrip from '../components/CategoryStrip';

const SORT_TABS = [
  { id: 'popularity', label: 'Popularity' },
  { id: 'price-asc', label: 'Price -- Low to High' },
  { id: 'price-desc', label: 'Price -- High to Low' },
  { id: 'discount-desc', label: 'Discount -- High to Low' },
  { id: 'newest', label: 'Newest First' },
];

const MAX_PRICE_CEILING = 160000;

export default function ProductListingPage() {
  const { products, wishlist } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const urlCategory = searchParams.get('category') || '';
  const urlQuery = searchParams.get('q') || '';
  const urlWishlistOnly = searchParams.get('wishlist') === '1';

  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_CEILING);
  const [minPrice, setMinPrice] = useState(0);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [brandQuery, setBrandQuery] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [newArrivalsOnly, setNewArrivalsOnly] = useState(false);
  const [excludeOutOfStock, setExcludeOutOfStock] = useState(true);
  const [sortBy, setSortBy] = useState('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory(urlCategory);
    setSelectedBrands([]);
  }, [urlCategory]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 140);
    return () => clearTimeout(t);
  }, [urlCategory, urlQuery, urlWishlistOnly]);

  const handleCategoryChange = (catSlug) => {
    setSelectedCategory(catSlug);
    setSelectedBrands([]);
    const nextParams = new URLSearchParams(location.search);
    if (catSlug) nextParams.set('category', catSlug);
    else nextParams.delete('category');
    navigate(`/products${nextParams.toString() ? `?${nextParams.toString()}` : ''}`, {
      replace: true,
    });
  };

  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const brandCounts = useMemo(() => {
    const pool = selectedCategory
      ? products.filter((p) => p.category === selectedCategory)
      : products;
    const map = {};
    for (const p of pool) {
      map[p.brand] = (map[p.brand] || 0) + 1;
    }
    return map;
  }, [products, selectedCategory]);

  const allBrands = useMemo(() => Object.keys(brandCounts).sort(), [brandCounts]);

  const visibleBrands = allBrands.filter((b) =>
    b.toLowerCase().includes(brandQuery.trim().toLowerCase())
  );

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleMinPriceChange = (val) => {
    setMinPrice(val);
    if (val > maxPrice) setMaxPrice(val);
  };

  const handleMaxPriceChange = (val) => {
    setMaxPrice(val);
    if (val < minPrice) setMinPrice(val);
  };

  const clearAllFilters = () => {
    setSelectedCategory('');
    setMinPrice(0);
    setMaxPrice(MAX_PRICE_CEILING);
    setSelectedBrands([]);
    setBrandQuery('');
    setMinRating(0);
    setMinDiscount(0);
    setNewArrivalsOnly(false);
    setExcludeOutOfStock(true);
    if (urlCategory || urlQuery || urlWishlistOnly) {
      navigate('/products');
    }
  };

  const filteredProducts = useMemo(() => {
    const q = urlQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (urlWishlistOnly && !wishlist.includes(p.id)) return false;
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (minDiscount > 0 && p.discountPercent < minDiscount) return false;
      if (newArrivalsOnly && !p.isNew) return false;
      if (excludeOutOfStock && !p.inStock) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'discount-desc') sorted.sort((a, b) => b.discountPercent - a.discountPercent);
    else if (sortBy === 'newest') sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    else sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));

    return sorted;
  }, [
    products,
    wishlist,
    urlWishlistOnly,
    selectedCategory,
    urlQuery,
    minPrice,
    maxPrice,
    selectedBrands,
    minRating,
    minDiscount,
    newArrivalsOnly,
    excludeOutOfStock,
    sortBy,
  ]);

  // Active Filter Chips
  const activeChips = [];
  if (selectedCategory) {
    activeChips.push({
      key: 'cat',
      label: `Category: ${selectedCategory}`,
      onRemove: () => handleCategoryChange(''),
    });
  }
  if (urlQuery) {
    activeChips.push({
      key: 'q',
      label: `Search: "${urlQuery}"`,
      onRemove: () => {
        const nextParams = new URLSearchParams(location.search);
        nextParams.delete('q');
        navigate(`/products${nextParams.toString() ? `?${nextParams.toString()}` : ''}`);
      },
    });
  }
  if (minPrice > 0 || maxPrice < MAX_PRICE_CEILING) {
    activeChips.push({
      key: 'price',
      label: `${formatINR(minPrice)} – ${maxPrice >= MAX_PRICE_CEILING ? '₹1,60,000+' : formatINR(maxPrice)}`,
      onRemove: () => {
        setMinPrice(0);
        setMaxPrice(MAX_PRICE_CEILING);
      },
    });
  }
  selectedBrands.forEach((b) =>
    activeChips.push({
      key: `brand-${b}`,
      label: b,
      onRemove: () => toggleBrand(b),
    })
  );
  if (minRating > 0) {
    activeChips.push({
      key: 'rating',
      label: `${minRating}★ & above`,
      onRemove: () => setMinRating(0),
    });
  }
  if (minDiscount > 0) {
    activeChips.push({
      key: 'discount',
      label: `${minDiscount}% or more off`,
      onRemove: () => setMinDiscount(0),
    });
  }
  if (newArrivalsOnly) {
    activeChips.push({
      key: 'new',
      label: 'New Arrivals',
      onRemove: () => setNewArrivalsOnly(false),
    });
  }

  const FilterPanel = (
    <div className="bg-light-surface rounded border border-light-outline-variant shadow-sm">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-light-outline-variant">
        <h2 className="font-title text-title-lg text-light-on-surface">Filters</h2>
        {activeChips.length > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="font-label text-label-md text-royal-blue hover:underline"
          >
            CLEAR ALL
          </button>
        )}
      </div>

      {/* Selected Chips Inside Sidebar */}
      {activeChips.length > 0 && (
        <div className="px-4 py-3 border-b border-light-outline-variant flex flex-wrap gap-1.5 bg-light-surface-container-low">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-light-outline-variant text-body-sm text-light-on-surface hover:border-error hover:text-error transition-colors"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}

      {/* Category Filter */}
      <details open className="group/det border-b border-light-outline-variant px-4 py-3.5">
        <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase tracking-wider text-light-on-surface list-none">
          <span>Category</span>
          <ChevronDown className="w-4 h-4 text-light-on-surface-variant group-open/det:rotate-180 transition-transform" />
        </summary>
        <div className="pt-3 flex flex-col gap-2">
          <label className="flex items-center justify-between gap-2 cursor-pointer">
            <span className="flex items-center gap-2.5">
              <input
                type="radio"
                name="category-filter"
                checked={selectedCategory === ''}
                onChange={() => handleCategoryChange('')}
                className="text-royal-blue focus:ring-royal-blue"
              />
              <span className="font-body text-body-md text-light-on-surface">All Categories</span>
            </span>
            <span className="text-body-sm text-light-on-surface-variant tabular-nums">
              ({categoryCounts.all || 0})
            </span>
          </label>
          {CATEGORIES.filter((c) => c.slug !== 'all').map((cat) => (
            <label key={cat.id} className="flex items-center justify-between gap-2 cursor-pointer">
              <span className="flex items-center gap-2.5">
                <input
                  type="radio"
                  name="category-filter"
                  checked={selectedCategory === cat.slug}
                  onChange={() => handleCategoryChange(cat.slug)}
                  className="text-royal-blue focus:ring-royal-blue"
                />
                <span className="font-body text-body-md text-light-on-surface">{cat.label}</span>
              </span>
              <span className="text-body-sm text-light-on-surface-variant tabular-nums">
                ({categoryCounts[cat.slug] || 0})
              </span>
            </label>
          ))}
        </div>
      </details>

      {/* Price Range */}
      <details open className="group/det border-b border-light-outline-variant px-4 py-3.5">
        <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase tracking-wider text-light-on-surface list-none">
          <span>Price Range</span>
          <ChevronDown className="w-4 h-4 text-light-on-surface-variant group-open/det:rotate-180 transition-transform" />
        </summary>
        <div className="pt-3 flex flex-col gap-3">
          <div className="flex items-center justify-between text-body-sm font-semibold text-royal-blue tabular-nums">
            <span>{formatINR(minPrice)}</span>
            <span>
              {maxPrice >= MAX_PRICE_CEILING ? '₹1,60,000+' : `Up to ${formatINR(maxPrice)}`}
            </span>
          </div>
          <input
            type="range"
            min="500"
            max={MAX_PRICE_CEILING}
            step="500"
            value={maxPrice}
            onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
            aria-label="Maximum price slider"
            className="w-full accent-royal-blue cursor-pointer"
          />
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1">
              <span className="font-body text-body-sm text-light-on-surface-variant">Min</span>
              <select
                value={minPrice}
                onChange={(e) => handleMinPriceChange(Number(e.target.value))}
                className="rounded border border-light-outline-variant bg-light-surface px-2 py-1.5 text-body-sm text-light-on-surface"
              >
                <option value={0}>₹0</option>
                <option value={1000}>₹1,000</option>
                <option value={5000}>₹5,000</option>
                <option value={15000}>₹15,000</option>
                <option value={25000}>₹25,000</option>
                <option value={50000}>₹50,000</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-body text-body-sm text-light-on-surface-variant">Max</span>
              <select
                value={maxPrice}
                onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
                className="rounded border border-light-outline-variant bg-light-surface px-2 py-1.5 text-body-sm text-light-on-surface"
              >
                <option value={2000}>₹2,000</option>
                <option value={5000}>₹5,000</option>
                <option value={15000}>₹15,000</option>
                <option value={30000}>₹30,000</option>
                <option value={60000}>₹60,000</option>
                <option value={100000}>₹1,00,000</option>
                <option value={MAX_PRICE_CEILING}>₹1,60,000+</option>
              </select>
            </label>
          </div>
        </div>
      </details>

      {/* Brand */}
      <details open className="group/det border-b border-light-outline-variant px-4 py-3.5">
        <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase tracking-wider text-light-on-surface list-none">
          <span>Brand</span>
          <ChevronDown className="w-4 h-4 text-light-on-surface-variant group-open/det:rotate-180 transition-transform" />
        </summary>
        <div className="pt-3 flex flex-col gap-2.5">
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 absolute left-2 text-light-on-surface-variant" />
            <input
              type="search"
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
              placeholder="Search Brand"
              className="w-full border-0 border-b border-light-outline-variant pl-7 pr-2 py-1 text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-royal-blue"
            />
          </div>
          <div className="max-h-48 overflow-y-auto flex flex-col gap-2 pr-1">
            {visibleBrands.length > 0 ? (
              visibleBrands.map((brand) => (
                <label key={brand} className="flex items-center justify-between gap-2 cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="rounded text-royal-blue focus:ring-royal-blue"
                    />
                    <span className="font-body text-body-md text-light-on-surface">{brand}</span>
                  </span>
                  <span className="text-body-sm text-light-on-surface-variant tabular-nums">
                    ({brandCounts[brand] || 0})
                  </span>
                </label>
              ))
            ) : (
              <span className="text-body-sm text-light-on-surface-variant">No matching brands</span>
            )}
          </div>
        </div>
      </details>

      {/* Customer Ratings */}
      <details open className="group/det border-b border-light-outline-variant px-4 py-3.5">
        <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase tracking-wider text-light-on-surface list-none">
          <span>Customer Ratings</span>
          <ChevronDown className="w-4 h-4 text-light-on-surface-variant group-open/det:rotate-180 transition-transform" />
        </summary>
        <div className="pt-3 flex flex-col gap-2.5">
          {[4.5, 4, 3].map((stars) => (
            <label key={stars} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={minRating === stars}
                onChange={() => setMinRating((r) => (r === stars ? 0 : stars))}
                className="rounded text-royal-blue focus:ring-royal-blue"
              />
              <span className="font-body text-body-md text-light-on-surface">{stars}★ &amp; above</span>
            </label>
          ))}
        </div>
      </details>

      {/* Discount */}
      <details open className="group/det border-b border-light-outline-variant px-4 py-3.5">
        <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase tracking-wider text-light-on-surface list-none">
          <span>Discount</span>
          <ChevronDown className="w-4 h-4 text-light-on-surface-variant group-open/det:rotate-180 transition-transform" />
        </summary>
        <div className="pt-3 flex flex-col gap-2.5">
          {[50, 40, 30, 15].map((pct) => (
            <label key={pct} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={minDiscount === pct}
                onChange={() => setMinDiscount((d) => (d === pct ? 0 : pct))}
                className="rounded text-royal-blue focus:ring-royal-blue"
              />
              <span className="font-body text-body-md text-light-on-surface">{pct}% or more</span>
            </label>
          ))}
        </div>
      </details>

      {/* Availability & New Arrivals */}
      <details open className="group/det px-4 py-3.5">
        <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase tracking-wider text-light-on-surface list-none">
          <span>Availability &amp; Offers</span>
          <ChevronDown className="w-4 h-4 text-light-on-surface-variant group-open/det:rotate-180 transition-transform" />
        </summary>
        <div className="pt-3 flex flex-col gap-2.5">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-body text-body-md text-light-on-surface">
              New Arrivals Only
            </span>
            <input
              type="checkbox"
              checked={newArrivalsOnly}
              onChange={(e) => setNewArrivalsOnly(e.target.checked)}
              className="rounded text-royal-blue focus:ring-royal-blue"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-body text-body-md text-light-on-surface">
              Exclude Out of Stock
            </span>
            <input
              type="checkbox"
              checked={excludeOutOfStock}
              onChange={(e) => setExcludeOutOfStock(e.target.checked)}
              className="rounded text-royal-blue focus:ring-royal-blue"
            />
          </label>
        </div>
      </details>
    </div>
  );

  const headingLabel = urlWishlistOnly
    ? 'My Wishlist'
    : urlQuery
    ? `"${urlQuery}"`
    : selectedCategory || 'All Products';

  return (
    <>
      <CategoryStrip />

      <main className="max-w-[1360px] w-full mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start flex-1">
        {/* Desktop Left Sidebar (25% / 3 cols) */}
        <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-20" aria-label="Product filters">
          {FilterPanel}
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 lg:hidden flex">
            <div className="w-80 max-w-[85vw] bg-light-background h-full overflow-y-auto p-3 flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="font-title text-title-md font-bold">Filter Products</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 rounded bg-white border border-light-outline-variant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {FilterPanel}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-2.5 rounded bg-royal-blue text-white font-label text-label-lg font-bold"
              >
                APPLY FILTERS ({filteredProducts.length})
              </button>
            </div>
          </div>
        )}

        {/* Right Content Area (75% / 9 cols) */}
        <section className="lg:col-span-9 flex flex-col gap-4">
          {/* Top Bar */}
          <div className="bg-light-surface rounded border border-light-outline-variant px-5 pt-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant"
              >
                <Link to="/" className="hover:text-royal-blue">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-light-on-surface font-medium">{headingLabel}</span>
              </nav>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant text-body-sm font-semibold text-royal-blue"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="font-title text-title-md text-light-on-surface tabular-nums">
                Showing {filteredProducts.length === 0 ? 0 : 1}–{filteredProducts.length} of{' '}
                {filteredProducts.length} results for{' '}
                <span className="font-bold">{headingLabel}</span>
              </h1>
            </div>

            {/* Active Filter Pills on Top Bar */}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-tint text-royal-blue font-label text-label-sm font-semibold hover:bg-red-50 hover:text-error transition-colors"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="font-label text-label-sm text-light-on-surface-variant hover:text-royal-blue underline ml-1"
                >
                  Reset all
                </button>
              </div>
            )}

            {/* Sort Tabs */}
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
              <span className="font-label text-label-md text-light-on-surface-variant pb-2.5 shrink-0">
                Sort By
              </span>
              <div role="tablist" aria-label="Sort products" className="flex items-center gap-6">
                {SORT_TABS.map((tab) => {
                  const active = sortBy === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSortBy(tab.id)}
                      className={`pb-2.5 border-b-2 font-label text-label-lg shrink-0 transition-colors duration-state-change ${
                        active
                          ? 'border-royal-blue text-royal-blue'
                          : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} showHighlights />
              ))}
            </div>
          ) : (
            <div className="bg-light-surface rounded border border-light-outline-variant p-12 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-headline-md text-light-on-surface">
                {urlWishlistOnly
                  ? 'Your Wishlist is Empty'
                  : 'Sorry, no matching products found!'}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                {urlWishlistOnly
                  ? 'Tap the heart icon on any product to save items you love.'
                  : 'Try adjusting your price range, clearing brand filters, or searching another term.'}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-2 px-6 py-2.5 rounded bg-royal-blue text-white font-label text-label-lg hover:bg-light-primary-dark"
              >
                {urlWishlistOnly ? 'Browse Products' : 'Clear All Filters'}
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
