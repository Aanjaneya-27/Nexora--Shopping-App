import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Clock,
  CreditCard,
  ShieldCheck,
  Truck,
  RefreshCw,
} from 'lucide-react';
import { HERO_SLIDES, MID_PROMO_BANNERS } from '../data/mockProducts';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';
import CategoryStrip from '../components/CategoryStrip';
import ProductCard from '../components/ProductCard';

function ScrollableProductCarousel({ id, title, subtitle, products, viewAllTo, badgeElement }) {
  const scrollRef = useRef(null);

  const scrollByAmount = (dir) => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth * 0.78;
    scrollRef.current.scrollBy({ left: dir * width, behavior: 'smooth' });
  };

  if (!products || products.length === 0) return null;

  return (
    <section
      id={id}
      className="relative bg-light-surface rounded border border-light-outline-variant p-4 md:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">{title}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">{subtitle}</p>
          </div>
          {badgeElement}
        </div>
        <Link
          to={viewAllTo}
          className="inline-flex items-center justify-center px-5 py-2 rounded bg-royal-blue text-white font-label text-label-lg hover:bg-light-primary-dark transition-colors duration-state-change shrink-0"
        >
          View All
        </Link>
      </div>

      <div className="relative group/carousel pt-4">
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label={`Scroll ${title} left`}
          className="hidden md:flex items-center justify-center absolute -left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-20 rounded bg-white/95 border border-light-outline-variant text-light-on-surface shadow-md hover:bg-white transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory items-stretch pb-1"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[215px] sm:w-[230px] lg:w-[242px] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label={`Scroll ${title} right`}
          className="hidden md:flex items-center justify-center absolute -right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-20 rounded bg-white/95 border border-light-outline-variant text-light-on-surface shadow-md hover:bg-white transition-opacity"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}

function BentoGridBox({ title, to, items }) {
  return (
    <div className="bg-light-surface rounded border border-light-outline-variant p-4 shadow-sm flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-headline text-title-lg text-light-on-surface font-bold">{title}</h3>
        <Link
          to={to}
          aria-label={`View ${title}`}
          className="w-7 h-7 rounded-full bg-royal-blue text-white flex items-center justify-center hover:bg-light-primary-dark shrink-0"
        >
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 flex-1">
        {items.slice(0, 4).map((item) => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="group border border-light-outline-variant rounded p-2.5 flex flex-col justify-between hover:shadow-sm transition-shadow bg-white"
          >
            <div className="aspect-square w-full flex items-center justify-center overflow-hidden p-1">
              <img
                src={item.images[0]}
                alt={item.shortTitle}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-state-change"
              />
            </div>
            <div className="pt-2">
              <p className="font-body text-body-sm text-light-on-surface truncate group-hover:text-royal-blue">
                {item.shortTitle}
              </p>
              <p className="font-label text-label-md text-emerald-text font-bold tabular-nums">
                {item.discountPercent >= 40
                  ? `Min. ${item.discountPercent}% Off`
                  : `From ${formatINR(item.price)}`}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const { products, recentlyViewed } = useStore();
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(21 * 3600 + 44 * 60 + 18);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const countdown = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 21 * 3600 + 44 * 60 + 18));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const currentSlide = HERO_SLIDES[slideIndex];

  const dealsOfTheDay = [...products]
    .sort((a, b) => b.discountPercent - a.discountPercent)
    .slice(0, 12);
  const electronics = products.filter((p) => p.category === 'Electronics');
  const mobiles = products.filter((p) => p.category === 'Mobiles');
  const fashion = products.filter((p) => p.category === 'Fashion');
  const appliances = products.filter((p) => p.category === 'Appliances');
  const homeProducts = products.filter((p) => p.category === 'Home');
  const beautyProducts = products.filter((p) => p.category === 'Beauty');
  const groceryProducts = products.filter((p) => p.category === 'Grocery');
  const recentProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <>
      <CategoryStrip />

      <main className="max-w-[1360px] w-full mx-auto px-4 py-4 flex flex-col gap-4 flex-1">
        {/* Auto-Playing Hero Sale Banner Carousel */}
        <section
          aria-label="Festive Sale Promotions"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative rounded overflow-hidden bg-light-on-background shadow-sm"
        >
          <div className="relative min-h-[280px] md:min-h-[340px] flex items-center">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B4B]/95 via-[#312E81]/80 to-transparent" />

            <div className="relative z-10 max-w-xl px-8 md:px-14 py-10 flex flex-col gap-3">
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded bg-warm-yellow text-light-on-background font-label text-label-md font-bold uppercase">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{currentSlide.eyebrow}</span>
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-white">
                {currentSlide.title}
              </h1>
              <p className="font-body text-body-lg text-[#E6E7F2]">{currentSlide.subtitle}</p>
              <div className="pt-2">
                <Link
                  to={currentSlide.ctaLink}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-warm-yellow text-light-on-background font-label text-label-lg font-bold hover:opacity-95 transition-opacity duration-state-change"
                >
                  <span>{currentSlide.ctaText}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous banner"
              className="hidden sm:inline-flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-16 rounded bg-white/90 text-light-on-surface hover:bg-white shadow"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next banner"
              className="hidden sm:inline-flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-16 rounded bg-white/90 text-light-on-surface hover:bg-white shadow"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIndex ? 'w-6 bg-warm-yellow' : 'w-2 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Flipkart Bank & Trust Offer Strip */}
        <section className="bg-light-surface rounded border border-light-outline-variant px-4 py-3 shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-3 text-body-sm">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-blue-tint text-royal-blue flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" />
            </span>
            <div>
              <p className="font-title text-title-sm text-light-on-surface font-semibold">
                10% Instant Bank Discount
              </p>
              <p className="text-body-sm text-light-on-surface-variant">HDFC &amp; Axis Cards</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-success-tint text-emerald-text flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4" />
            </span>
            <div>
              <p className="font-title text-title-sm text-light-on-surface font-semibold">
                Free Express Delivery
              </p>
              <p className="text-body-sm text-light-on-surface-variant">On Nexora Assured items</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-promo-tint text-cart-orange flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4" />
            </span>
            <div>
              <p className="font-title text-title-sm text-light-on-surface font-semibold">
                10-Day Easy Returns
              </p>
              <p className="text-body-sm text-light-on-surface-variant">Instant doorstep pickup</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-blue-tint text-royal-blue flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div>
              <p className="font-title text-title-sm text-light-on-surface font-semibold">
                100% Authentic Brands
              </p>
              <p className="text-body-sm text-light-on-surface-variant">Brand warranty included</p>
            </div>
          </div>
        </section>

        {/* Deals of the Day with Live Countdown Timer */}
        <ScrollableProductCarousel
          id="deals-of-the-day"
          title="Deals of the Day"
          subtitle="Limited-time price drops refreshed daily across top categories"
          products={dealsOfTheDay}
          viewAllTo="/products"
          badgeElement={
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-promo-tint border border-warm-yellow text-light-on-background font-mono text-mono-sm font-bold tabular-nums">
              <Clock className="w-4 h-4 text-buy-orange" />
              <span>
                {hrs}h : {mins}m : {secs}s Left
              </span>
            </span>
          }
        />

        {/* Best of Electronics (10 products) */}
        <ScrollableProductCarousel
          id="electronics-deals"
          title="Best of Electronics"
          subtitle="Gaming laptops, ANC headphones, iPads, monitors, cameras & smartwatches"
          products={electronics}
          viewAllTo="/products?category=Electronics"
        />

        {/* 3-Card Mid Promotional Banner Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4" aria-label="Featured promotions">
          {MID_PROMO_BANNERS.map((banner) => (
            <Link
              key={banner.id}
              to={banner.to}
              className={`group rounded overflow-hidden bg-gradient-to-r ${banner.bgClass} text-white p-5 flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow`}
            >
              <div className="flex flex-col gap-1.5">
                <span className="self-start px-2 py-0.5 rounded-sm bg-warm-yellow text-light-on-background font-label text-label-sm font-bold">
                  {banner.tag}
                </span>
                <h3 className="font-headline text-headline-md font-bold leading-snug">
                  {banner.title}
                </h3>
                <p className="font-body text-body-sm text-white/85">{banner.subtitle}</p>
                <span className="inline-flex items-center gap-1 pt-1 font-label text-label-md text-warm-yellow group-hover:underline">
                  <span>{banner.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="w-24 h-24 rounded bg-white p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                />
              </div>
            </Link>
          ))}
        </section>

        {/* Trending Smartphones (9 phones) */}
        <ScrollableProductCarousel
          id="smartphone-deals"
          title="Trending 5G Smartphones"
          subtitle="Pixel 9 Pro, Galaxy S24, iPhone 15, OnePlus 12R, Nothing (2a) & Redmi Note 13 Pro+"
          products={mobiles}
          viewAllTo="/products?category=Mobiles"
        />

        {/* Top Fashion Deals (10 products) */}
        <ScrollableProductCarousel
          id="fashion-deals"
          title="Top Fashion Deals"
          subtitle="Sneakers, Levi's denim, bomber jackets, Titan watches, totes & ethnic wear"
          products={fashion}
          viewAllTo="/products?category=Fashion"
        />

        {/* Flipkart 3-Column 2x2 Bento Showcase */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4" aria-label="Curated category showcases">
          <BentoGridBox
            title="Season's Top Fashion Picks"
            to="/products?category=Fashion"
            items={fashion.slice(4, 8)}
          />
          <BentoGridBox
            title="Gadgets & Tech Accessories"
            to="/products?category=Electronics"
            items={electronics.slice(6, 10)}
          />
          <BentoGridBox
            title="Home, TVs & Appliances"
            to="/products?category=Appliances"
            items={[...appliances.slice(4, 6), ...homeProducts.slice(0, 2)]}
          />
        </section>

        {/* TVs & Home Appliances */}
        <ScrollableProductCarousel
          id="appliances-deals"
          title="TVs & Home Appliances"
          subtitle="4K Smart TVs, Dual Inverter ACs, Side-by-Side Fridges, Air Fryers & Dyson Vacuums"
          products={appliances}
          viewAllTo="/products?category=Appliances"
        />

        {/* Home & Furniture */}
        <ScrollableProductCarousel
          id="home-deals"
          title="Home & Furniture Upgrades"
          subtitle="Solid oak desks, ergonomic chairs, orthopedic mattresses, ceramic dinnerware & decor"
          products={homeProducts}
          viewAllTo="/products?category=Home"
        />

        {/* Beauty & Grooming */}
        <ScrollableProductCarousel
          id="beauty-deals"
          title="Beauty, Skincare & Grooming"
          subtitle="Serums, Clinique hydrators, luxury perfumes, makeup kits & Philips trimmers"
          products={beautyProducts}
          viewAllTo="/products?category=Beauty"
        />

        {/* Supermart Grocery */}
        <ScrollableProductCarousel
          id="grocery-deals"
          title="Nexora Supermart Grocery"
          subtitle="California almonds, aged basmati rice, Italian espresso beans, raw honey & Lindt"
          products={groceryProducts}
          viewAllTo="/products?category=Grocery"
        />

        {/* Recently Viewed / Recommended For You */}
        {recentProducts.length > 0 && (
          <ScrollableProductCarousel
            id="recently-viewed"
            title="Recently Viewed & Picks For You"
            subtitle="Continue exploring products tailored to your browsing history"
            products={recentProducts}
            viewAllTo="/products"
          />
        )}
      </main>
    </>
  );
}
