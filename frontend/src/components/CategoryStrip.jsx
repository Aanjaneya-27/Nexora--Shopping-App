import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Tag,
  Smartphone,
  Laptop,
  Shirt,
  Refrigerator,
  Armchair,
  Sparkles,
  ShoppingBasket,
} from 'lucide-react';
import { CATEGORIES } from '../data/mockProducts';

const ICON_MAP = {
  Tag,
  Smartphone,
  Laptop,
  Shirt,
  Refrigerator,
  Armchair,
  Sparkles,
  ShoppingBasket,
};

export default function CategoryStrip() {
  const location = useLocation();
  const activeCat = new URLSearchParams(location.search).get('category') || '';

  return (
    <nav
      className="bg-light-surface border-b border-light-outline-variant shadow-sm no-print"
      aria-label="Product categories"
    >
      <div className="max-w-[1360px] mx-auto px-4 py-3 flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const IconComponent = ICON_MAP[cat.icon] || Tag;
          const to = cat.slug === 'all' ? '/products' : `/products?category=${encodeURIComponent(cat.slug)}`;
          const isActive =
            location.pathname === '/products' &&
            ((cat.slug === 'all' && !activeCat) || activeCat === cat.slug);

          return (
            <Link
              key={cat.id}
              to={to}
              className="flex flex-col items-center gap-1.5 min-w-[78px] group shrink-0"
            >
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-state-change ${
                  isActive
                    ? 'bg-royal-blue text-white'
                    : `${cat.badgeBg} ${cat.iconColor} group-hover:bg-blue-tint`
                }`}
              >
                <IconComponent className="w-5 h-5" aria-hidden="true" />
              </span>
              <span
                className={`font-label text-label-md whitespace-nowrap transition-colors duration-state-change ${
                  isActive
                    ? 'text-royal-blue font-bold'
                    : 'text-light-on-surface group-hover:text-royal-blue'
                }`}
              >
                {cat.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
