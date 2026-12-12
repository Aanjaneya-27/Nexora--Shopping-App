import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-[#1E1B4B] text-white mt-10 no-print">
      <div className="max-w-[1360px] mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8 border-b border-white/10">
        <div className="flex flex-col gap-2">
          <h4 className="font-label text-label-md uppercase tracking-wider text-white/60 mb-1">
            About
          </h4>
          <Link to="/products" className="font-body text-body-sm text-white/90 hover:underline">
            All Categories
          </Link>
          <Link to="/orders" className="font-body text-body-sm text-white/90 hover:underline">
            Track Your Order
          </Link>
          <Link to="/seller" className="font-body text-body-sm text-white/90 hover:underline">
            Sell on Nexora
          </Link>
          <Link to="/login" className="font-body text-body-sm text-white/90 hover:underline">
            My Account / Login
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-label text-label-md uppercase tracking-wider text-white/60 mb-1">
            Categories
          </h4>
          <Link to="/products?category=Mobiles" className="font-body text-body-sm text-white/90 hover:underline">
            Mobiles &amp; Tablets
          </Link>
          <Link to="/products?category=Electronics" className="font-body text-body-sm text-white/90 hover:underline">
            Electronics &amp; Audio
          </Link>
          <Link to="/products?category=Fashion" className="font-body text-body-sm text-white/90 hover:underline">
            Fashion &amp; Footwear
          </Link>
          <Link to="/products?category=Appliances" className="font-body text-body-sm text-white/90 hover:underline">
            TVs &amp; Appliances
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-label text-label-md uppercase tracking-wider text-white/60 mb-1">
            Consumer Policy
          </h4>
          <span className="font-body text-body-sm text-white/80">10-Day Easy Returns</span>
          <span className="font-body text-body-sm text-white/80">Nexora Assured Warranty</span>
          <span className="font-body text-body-sm text-white/80">GST Invoicing Available</span>
        </div>

        <div className="col-span-2 flex flex-col gap-3">
          <BrandLogo variant="footer" subtitle="Express Plus" />
          <p className="font-body text-body-sm text-white/75 leading-relaxed max-w-md">
            Nexora Internet Private Limited, Embassy TechVillage, Outer Ring Road, Devarabeesanahalli Village, Bengaluru, 560103, Karnataka, India.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-body-sm text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-warm-yellow" /> 100% Secure
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-warm-yellow" /> Free Express Delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4 text-warm-yellow" /> Easy Replacement
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4 text-body-sm text-white/70">
        <span>&copy; 2026 Nexora. Built with React, Vite &amp; Tailwind CSS.</span>
        <span>Payments: UPI • Visa • Mastercard • RuPay • Net Banking • COD</span>
      </div>
    </footer>
  );
}
