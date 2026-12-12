import React, { useState, useMemo } from 'react';
import {
  Star,
  CheckCircle2,
  ThumbsUp,
  ThumbsDown,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

function CircularScoreRing({ label, score }) {
  const pct = Math.min(100, Math.max(0, (score / 5) * 100));
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-14 h-14 flex items-center justify-center">
        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="4"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#059669"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span className="absolute font-title text-title-sm font-bold text-light-on-surface tabular-nums">
          {score.toFixed(1)}
        </span>
      </div>
      <span className="font-label text-label-sm text-light-on-surface-variant text-center">
        {label}
      </span>
    </div>
  );
}

function getFeatureMetrics(category, baseRating) {
  const clamp = (v) => Math.min(4.9, Math.max(3.8, Number(v.toFixed(1))));
  if (category === 'Mobiles') {
    return [
      { label: 'Camera', score: clamp(baseRating + 0.1) },
      { label: 'Battery', score: clamp(baseRating - 0.1) },
      { label: 'Display', score: clamp(baseRating + 0.2) },
      { label: 'Design', score: clamp(baseRating) },
    ];
  }
  if (category === 'Electronics') {
    return [
      { label: 'Performance', score: clamp(baseRating + 0.1) },
      { label: 'Build Quality', score: clamp(baseRating) },
      { label: 'Battery / Power', score: clamp(baseRating - 0.1) },
      { label: 'Value', score: clamp(baseRating + 0.1) },
    ];
  }
  if (category === 'Fashion') {
    return [
      { label: 'Comfort', score: clamp(baseRating + 0.1) },
      { label: 'Fit & Sizing', score: clamp(baseRating) },
      { label: 'Fabric / Finish', score: clamp(baseRating) },
      { label: 'Style', score: clamp(baseRating + 0.2) },
    ];
  }
  return [
    { label: 'Quality', score: clamp(baseRating + 0.1) },
    { label: 'Durability', score: clamp(baseRating) },
    { label: 'Packaging', score: clamp(baseRating + 0.1) },
    { label: 'Value for Money', score: clamp(baseRating) },
  ];
}

function buildDefaultReviews(product) {
  const imgs = product.images?.length ? product.images : [];
  const alt1 = imgs[0];
  const alt2 = imgs[1] || imgs[0];
  const alt3 = imgs[2] || imgs[0];

  return [
    {
      id: `${product.id}-def-1`,
      rating: 5,
      title: 'Worth every rupee! Genuine Nexora Assured delivery',
      comment: `Ordered ${product.shortTitle} during the festive sale and got next-day delivery in sealed original brand box. Finish, performance and overall build quality feel super premium.`,
      photos: [alt1, alt2].filter(Boolean),
      author: 'Rohan Verma',
      city: 'Bengaluru',
      date: '4 days ago',
      helpful: 214,
      unhelpful: 11,
    },
    {
      id: `${product.id}-def-2`,
      rating: 5,
      title: 'Best in this price segment — unboxing photos attached',
      comment: `Super impressed with the ${product.brand} quality and bank discount offer. Looks even cleaner in person than the listing photos. Sharing real unboxing shots for other buyers!`,
      photos: [alt2, alt3].filter(Boolean),
      author: 'Ananya Iyer',
      city: 'Mumbai',
      date: '1 week ago',
      helpful: 148,
      unhelpful: 6,
    },
    {
      id: `${product.id}-def-3`,
      rating: 4,
      title: 'Very good quality & fast express shipping',
      comment: `Packaging was intact with GST invoice inside. Using it daily for the past two weeks and zero complaints so far. Great value with the ${product.discountPercent}% discount.`,
      photos: [alt3 || alt1].filter(Boolean),
      author: 'Vikram Singh',
      city: 'New Delhi',
      date: '2 weeks ago',
      helpful: 79,
      unhelpful: 5,
    },
    {
      id: `${product.id}-def-4`,
      rating: 5,
      title: 'Highly recommended! Authentic brand warranty included',
      comment: `Everything matched the specifications table accurately. Smooth checkout and timely doorstep update.`,
      photos: [],
      author: 'Sneha Patel',
      city: 'Ahmedabad',
      date: '3 weeks ago',
      helpful: 53,
      unhelpful: 2,
    },
  ];
}

export default function CustomerReviewsSection({ product }) {
  const { reviews, addProductReview } = useStore();
  const userReviews = reviews[product.id] || [];
  const defaultReviews = useMemo(() => buildDefaultReviews(product), [product]);
  const allReviews = useMemo(
    () => [...userReviews, ...defaultReviews],
    [userReviews, defaultReviews]
  );

  const [votes, setVotes] = useState({});
  const [composerOpen, setComposerOpen] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const [attachAngles, setAttachAngles] = useState(true);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');

  // Lightbox state
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const allPhotos = useMemo(() => {
    const items = [];
    allReviews.forEach((rev) => {
      (rev.photos || []).forEach((src) => {
        if (src) {
          items.push({
            src,
            author: rev.author,
            city: rev.city,
            rating: rev.rating,
            title: rev.title,
            comment: rev.comment,
          });
        }
      });
    });
    return items;
  }, [allReviews]);

  const featureMetrics = getFeatureMetrics(product.category, product.rating);

  const totalRatings = product.ratingsCount || 1200;
  const starBreakdown = [
    { star: 5, pct: 64, color: 'bg-emerald-green' },
    { star: 4, pct: 22, color: 'bg-emerald-green' },
    { star: 3, pct: 8, color: 'bg-emerald-green' },
    { star: 2, pct: 3, color: 'bg-cart-orange' },
    { star: 1, pct: 3, color: 'bg-buy-orange' },
  ];

  const handleVote = (revId, type) => {
    setVotes((prev) => {
      const current = prev[revId];
      return { ...prev, [revId]: current === type ? null : type };
    });
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const photos = [];
    if (attachAngles && product.images?.[0]) photos.push(product.images[0]);
    if (customPhotoUrl.trim()) photos.push(customPhotoUrl.trim());
    addProductReview(product.id, {
      rating: newRating,
      title: newTitle,
      comment: newComment,
      photos,
    });
    setComposerOpen(false);
    setNewTitle('');
    setNewComment('');
    setCustomPhotoUrl('');
  };

  return (
    <section className="border border-light-outline-variant rounded overflow-hidden bg-white">
      {/* Header */}
      <div className="px-5 py-4 bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Ratings &amp; Reviews
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Verified customer feedback &amp; real product photos
          </p>
        </div>
        <button
          type="button"
          onClick={() => setComposerOpen((o) => !o)}
          className="px-4 py-2 rounded border border-light-outline-variant bg-white text-royal-blue font-label text-label-lg hover:bg-blue-tint shadow-sm transition-colors"
        >
          {composerOpen ? 'Close Review Form' : 'Rate Product'}
        </button>
      </div>

      {/* Inline Rate & Review Form */}
      {composerOpen && (
        <form
          onSubmit={handleSubmitReview}
          className="p-5 bg-blue-tint/30 border-b border-light-outline-variant flex flex-col gap-3.5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-title text-title-sm text-light-on-surface">Your Rating:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setNewRating(s)}
                  className={`p-1 ${
                    newRating >= s ? 'text-cart-orange' : 'text-light-outline-variant'
                  }`}
                >
                  <Star className="w-6 h-6 fill-current" />
                </button>
              ))}
            </div>
            <span className="font-label text-label-md text-emerald-text font-bold">
              {newRating} ★
            </span>
          </div>

          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Review Headline (e.g., Super crisp display & fast delivery!)"
            className="rounded border border-light-outline-variant bg-white px-3 py-2 text-body-md focus:outline-none focus:border-royal-blue"
          />

          <textarea
            rows={3}
            required
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your honest experience with build quality, value, and delivery..."
            className="rounded border border-light-outline-variant bg-white px-3 py-2 text-body-md focus:outline-none focus:border-royal-blue"
          />

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 cursor-pointer text-body-sm text-light-on-surface">
              <input
                type="checkbox"
                checked={attachAngles}
                onChange={(e) => setAttachAngles(e.target.checked)}
                className="rounded text-royal-blue"
              />
              <Camera className="w-4 h-4 text-royal-blue" />
              <span>Attach product unboxing image</span>
            </label>
            <input
              type="url"
              value={customPhotoUrl}
              onChange={(e) => setCustomPhotoUrl(e.target.value)}
              placeholder="Optional custom photo URL"
              className="flex-1 min-w-[200px] rounded border border-light-outline-variant bg-white px-3 py-1.5 text-body-sm"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="px-4 py-2 rounded border border-light-outline-variant bg-white font-label text-label-md"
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
      )}

      {/* Rating Summary + Histogram + Circular Feature Rings */}
      <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-light-outline-variant">
        {/* Big Score */}
        <div className="md:col-span-3 flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="font-display text-4xl font-extrabold text-light-on-surface tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <Star className="w-7 h-7 text-light-on-surface fill-current" />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {totalRatings.toLocaleString('en-IN')} Ratings &amp;
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {(product.reviewsCount + userReviews.length).toLocaleString('en-IN')} Reviews
          </p>
        </div>

        {/* 5-Bar Histogram */}
        <div className="md:col-span-4 flex flex-col gap-1.5">
          {starBreakdown.map((row) => {
            const count = Math.round((totalRatings * row.pct) / 100);
            return (
              <div key={row.star} className="flex items-center gap-2.5 text-body-sm tabular-nums">
                <span className="w-7 font-semibold text-light-on-surface flex items-center gap-0.5">
                  {row.star} <Star className="w-3 h-3 fill-current" />
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.color}`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <span className="w-12 text-right text-light-on-surface-variant">
                  {count.toLocaleString('en-IN')}
                </span>
              </div>
            );
          })}
        </div>

        {/* Circular Category Ratings */}
        <div className="md:col-span-5 grid grid-cols-4 gap-2 pt-2 md:pt-0 md:border-l md:border-light-outline-variant md:pl-4">
          {featureMetrics.map((m) => (
            <CircularScoreRing key={m.label} label={m.label} score={m.score} />
          ))}
        </div>
      </div>

      {/* Customer Uploaded Photos Strip */}
      {allPhotos.length > 0 && (
        <div className="px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-low/40">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-title text-title-sm text-light-on-surface font-bold flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-royal-blue" />
              <span>Images uploaded by customers ({allPhotos.length})</span>
            </h3>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
            {allPhotos.slice(0, 8).map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative w-20 h-20 rounded border border-light-outline-variant bg-white p-1 shrink-0 overflow-hidden hover:border-royal-blue transition-colors group"
              >
                <img
                  src={photo.src}
                  alt={`Customer upload ${idx + 1}`}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                />
                {idx === 7 && allPhotos.length > 8 && (
                  <span className="absolute inset-0 bg-black/55 text-white font-label text-label-md font-bold flex items-center justify-center">
                    +{allPhotos.length - 8}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Individual Review Cards with Product Photos */}
      <div className="divide-y divide-light-outline-variant">
        {allReviews.map((rev) => {
          const userVote = votes[rev.id];
          const helpfulCount = (rev.helpful || 0) + (userVote === 'up' ? 1 : 0);
          const unhelpfulCount = (rev.unhelpful || 0) + (userVote === 'down' ? 1 : 0);

          return (
            <article key={rev.id} className="p-5 flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-white font-label text-label-sm font-bold tabular-nums ${
                    rev.rating >= 3 ? 'bg-emerald-green' : 'bg-buy-orange'
                  }`}
                >
                  <span>{rev.rating}</span>
                  <Star className="w-3 h-3 fill-current" />
                </span>
                <h4 className="font-title text-title-sm text-light-on-surface font-semibold">
                  {rev.title}
                </h4>
              </div>

              <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                {rev.comment}
              </p>

              {/* Review Card Thumbnails */}
              {rev.photos && rev.photos.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {rev.photos.map((imgSrc, pIdx) => {
                    const globalIdx = allPhotos.findIndex(
                      (item) => item.src === imgSrc && item.author === rev.author
                    );
                    return (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => setLightboxIdx(globalIdx >= 0 ? globalIdx : 0)}
                        className="w-16 h-16 rounded border border-light-outline-variant bg-white p-1 overflow-hidden hover:border-royal-blue transition-colors"
                      >
                        <img
                          src={imgSrc}
                          alt={`${rev.author} review photo ${pIdx + 1}`}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Footer: Verified Buyer + Helpful Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="font-body text-body-sm text-light-on-surface-variant flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-light-on-surface">{rev.author}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-light-on-surface-variant" />
                  <span>Certified Buyer, {rev.city || 'India'}</span>
                  <span>•</span>
                  <span>{rev.date || 'Recently'}</span>
                </p>

                <div className="flex items-center gap-4 text-body-sm text-light-on-surface-variant tabular-nums">
                  <button
                    type="button"
                    onClick={() => handleVote(rev.id, 'up')}
                    className={`inline-flex items-center gap-1 hover:text-royal-blue transition-colors ${
                      userVote === 'up' ? 'text-royal-blue font-bold' : ''
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{helpfulCount}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVote(rev.id, 'down')}
                    className={`inline-flex items-center gap-1 hover:text-error transition-colors ${
                      userVote === 'down' ? 'text-error font-bold' : ''
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                    <span>{unhelpfulCount}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Customer Photo Lightbox Modal */}
      {lightboxIdx !== null && allPhotos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-md shadow-2xl max-w-3xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden relative">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-7 bg-light-surface-container-low p-6 flex items-center justify-center relative min-h-[300px]">
              <img
                src={allPhotos[lightboxIdx].src}
                alt="Customer review large preview"
                className="max-h-[380px] w-full object-contain"
              />
              {allPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((i) => (i - 1 + allPhotos.length) % allPhotos.length)
                    }
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i + 1) % allPhotos.length)}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <div className="md:col-span-5 p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-green text-white font-label text-label-sm font-bold">
                    {allPhotos[lightboxIdx].rating} <Star className="w-3 h-3 fill-current" />
                  </span>
                  <span className="font-title text-title-sm font-bold">
                    {allPhotos[lightboxIdx].title}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                  {allPhotos[lightboxIdx].comment}
                </p>
              </div>
              <div className="pt-3 border-t border-light-outline-variant text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-text" />
                <span>
                  {allPhotos[lightboxIdx].author} • Certified Buyer,{' '}
                  {allPhotos[lightboxIdx].city}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
