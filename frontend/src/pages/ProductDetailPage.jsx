import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShoppingCart,
  Zap,
  Star,
  Tag,
  MapPin,
  ZoomIn,
  ChevronRight,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, formatDeliveryDate } from '../utils/formatters';
import CategoryStrip from '../components/CategoryStrip';
import CustomerReviewsSection from '../components/CustomerReviewsSection';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, wishlist, toggleWishlist, trackView } = useStore();

  const product = products.find((p) => p.id === id) || products[0];

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || 'Default');
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0] || 'Standard');
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50, active: false });
  const [pincode, setPincode] = useState('560038');
  const [pincodeResult, setPincodeResult] = useState({
    valid: true,
    message: `Delivery by ${formatDeliveryDate(1)}, 11 PM`,
  });

  useEffect(() => {
    setActiveImage(product.images[0]);
    setSelectedColor(product.colors?.[0]?.name || 'Default');
    setSelectedVariant(product.variants?.[0] || 'Standard');
    trackView(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, trackView]);

  const isWishlisted = wishlist.includes(product.id);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y, active: true });
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      setPincodeResult({
        valid: false,
        message: 'Please enter a valid 6-digit Indian pincode (e.g. 560038).',
      });
      return;
    }
    const metroPrefixes = ['1', '4', '5', '6'];
    const days = metroPrefixes.includes(clean[0]) ? 1 : 3;
    setPincodeResult({
      valid: true,
      message: `Delivery by ${formatDeliveryDate(days)}, 9 PM — Free Delivery`,
    });
  };

  const handleAddToCart = () => {
    addToCart(product, { color: selectedColor, variant: selectedVariant });
  };

  const handleBuyNow = () => {
    addToCart(product, { color: selectedColor, variant: selectedVariant, silent: true });
    navigate('/checkout');
  };

  const galleryImages = Array.from(
    new Set([
      ...(product.images || []),
      ...(product.colors?.map((c) => c.image).filter(Boolean) || []),
    ])
  );

  return (
    <>
      <CategoryStrip />

      <main className="max-w-[1360px] w-full mx-auto px-4 py-4 flex-1">
        <div className="bg-light-surface rounded border border-light-outline-variant p-4 md:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (40% / 5 cols, Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 flex flex-col gap-4">
            <div className="flex gap-3">
              {/* Vertical Thumbnail Gallery */}
              <div
                className="flex flex-col gap-2 shrink-0"
                role="listbox"
                aria-label="Product angle thumbnails"
              >
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setActiveImage(img)}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 rounded bg-light-surface p-1 overflow-hidden transition-colors ${
                      activeImage === img
                        ? 'border-2 border-royal-blue'
                        : 'border border-light-outline-variant hover:border-royal-blue'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.shortTitle} angle ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image Preview with Hover Zoom */}
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setZoomPos((z) => ({ ...z, active: false }))}
                className="relative flex-1 aspect-square rounded border border-light-outline-variant bg-light-surface p-6 flex items-center justify-center overflow-hidden cursor-zoom-in"
              >
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.shortTitle)}
                  aria-label="Toggle wishlist"
                  className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center ${
                    isWishlisted ? 'text-error' : 'text-light-on-surface-variant hover:text-error'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                <img
                  src={activeImage}
                  alt={product.title}
                  style={
                    zoomPos.active
                      ? {
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                          transform: 'scale(1.85)',
                        }
                      : undefined
                  }
                  className="w-full h-full object-contain transition-transform duration-150"
                />

                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant pointer-events-none">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hover to zoom</span>
                </span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded bg-cart-orange text-white hover:opacity-95 transition-opacity duration-state-change shadow-sm font-label text-label-lg font-bold tracking-wide"
              >
                <ShoppingCart className="w-5 h-5 fill-current" aria-hidden="true" />
                <span>ADD TO CART</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded bg-buy-orange text-white hover:opacity-95 transition-opacity duration-state-change shadow-sm font-label text-label-lg font-bold tracking-wide"
              >
                <Zap className="w-5 h-5 fill-current" aria-hidden="true" />
                <span>BUY NOW</span>
              </button>
            </div>
          </div>

          {/* Right Column (60% / 7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant"
            >
              <Link to="/" className="hover:text-royal-blue">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="hover:text-royal-blue"
              >
                {product.category}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-light-on-surface font-medium">{product.shortTitle}</span>
            </nav>

            {/* Title & Rating */}
            <div className="flex flex-col gap-2">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                {product.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-green text-white font-label text-label-md font-bold tabular-nums">
                  <span>{product.rating.toFixed(1)}</span>
                  <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                </span>
                <span className="font-label text-label-lg text-light-on-surface-variant tabular-nums">
                  {product.ratingsCount.toLocaleString('en-IN')} Ratings &amp;{' '}
                  {product.reviewsCount.toLocaleString('en-IN')} Reviews
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-tint text-royal-blue font-label text-label-sm font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Nexora Assured
                </span>
              </div>
            </div>

            {/* Price Block */}
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-emerald-text font-bold">
                Special Price
              </span>
              <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                <span className="font-display text-display-lg-mobile text-light-on-surface font-extrabold">
                  {formatINR(product.price)}
                </span>
                <span className="font-body text-body-lg text-light-on-surface-variant line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="font-title text-title-md text-emerald-text font-bold">
                  {product.discountPercent}% off
                </span>
              </div>
            </div>

            {/* Bank Offers */}
            <section aria-label="Available bank offers" className="flex flex-col gap-2">
              <h2 className="font-title text-title-sm text-light-on-surface font-bold">
                Available Offers
              </h2>
              <ul className="flex flex-col gap-2">
                {(product.bankOffers || []).map((offer, i) => {
                  const [prefix, ...rest] = offer.split(':');
                  return (
                    <li
                      key={i}
                      className="flex items-start gap-2 font-body text-body-md text-light-on-surface"
                    >
                      <Tag
                        className="w-4 h-4 text-emerald-text shrink-0 mt-1 fill-current"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold">{prefix}:</strong>
                        {rest.join(':')}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Color & Variant Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-3 border-y border-light-outline-variant">
              {product.colors?.length > 0 && (
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Color: <strong className="text-light-on-surface">{selectedColor}</strong>
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {product.colors.map((c) => {
                      const active = selectedColor === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => {
                            setSelectedColor(c.name);
                            if (c.image) setActiveImage(c.image);
                          }}
                          aria-label={c.name}
                          title={c.name}
                          className={`w-12 h-12 rounded p-1 bg-light-surface transition-all ${
                            active
                              ? 'border-2 border-royal-blue shadow-sm'
                              : 'border border-light-outline-variant hover:border-royal-blue'
                          }`}
                        >
                          <img
                            src={c.image || product.images[0]}
                            alt={c.name}
                            className="w-full h-full object-contain"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {product.variants?.length > 0 && (
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {product.variantLabel || 'Variant'}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {product.variants.map((v) => {
                      const active = selectedVariant === v;
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={`px-3.5 py-1.5 rounded font-label text-label-md transition-colors ${
                            active
                              ? 'border-2 border-royal-blue bg-blue-tint text-royal-blue font-bold'
                              : 'border border-light-outline-variant text-light-on-surface hover:border-royal-blue'
                          }`}
                        >
                          {v}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Delivery Pincode Checker */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="pincode-input"
                className="font-title text-title-sm text-light-on-surface font-bold"
              >
                Delivery
              </label>
              <form onSubmit={handleCheckPincode} className="flex items-center gap-2 max-w-sm">
                <div className="relative flex-1 flex items-center">
                  <MapPin
                    className="w-4 h-4 absolute left-2.5 text-royal-blue"
                    aria-hidden="true"
                  />
                  <input
                    id="pincode-input"
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter Delivery Pincode"
                    maxLength={6}
                    className="w-full rounded border border-light-outline-variant pl-9 pr-3 py-1.5 text-body-md text-light-on-surface focus:outline-none focus:border-royal-blue focus:ring-1 focus:ring-royal-blue tabular-nums"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded border border-royal-blue text-royal-blue font-label text-label-lg hover:bg-blue-tint"
                >
                  Check
                </button>
              </form>
              <p
                className={`font-body text-body-md ${
                  pincodeResult.valid ? 'text-light-on-surface' : 'text-error'
                }`}
              >
                {pincodeResult.valid ? (
                  <>
                    <span className="font-semibold">{pincodeResult.message}</span>{' '}
                    <span className="text-emerald-text font-semibold">| Free</span>{' '}
                    <span className="line-through text-light-on-surface-variant">₹40</span>
                  </>
                ) : (
                  pincodeResult.message
                )}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Seller: <span className="text-royal-blue font-semibold">{product.seller}</span> • 10 Days Replacement Policy
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-col gap-2">
              <h2 className="font-title text-title-sm text-light-on-surface font-bold">
                Highlights
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 list-disc pl-5 font-body text-body-md text-light-on-surface">
                {(product.highlights || []).map((hl, i) => (
                  <li key={i}>{hl}</li>
                ))}
              </ul>
            </div>

            {/* Specifications Table */}
            <section className="border border-light-outline-variant rounded overflow-hidden">
              <h2 className="px-4 py-3 bg-light-surface-container-low border-b border-light-outline-variant font-headline text-headline-md text-light-on-surface">
                Specifications
              </h2>
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {(product.specs || []).map((spec, i) => (
                    <tr key={i}>
                      <th className="w-1/3 px-4 py-2.5 text-light-on-surface-variant font-medium bg-light-surface-container-low/50">
                        {spec.label}
                      </th>
                      <td
                        className={`px-4 py-2.5 text-light-on-surface ${
                          spec.mono ? 'font-mono text-mono-sm' : ''
                        }`}
                      >
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* Customer Reviews with Product Photos */}
            <CustomerReviewsSection product={product} />
          </div>
        </div>
      </main>
    </>
  );
}
