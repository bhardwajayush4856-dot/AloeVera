import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { BRAND_CONFIG } from '../data/storeConfig';

export function Footer() {
  return (
    <footer className="bg-forest text-cream border-t border-forest-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="font-display text-3xl font-semibold tracking-[0.06em] text-cream inline-block">
              {BRAND_CONFIG.name}
            </Link>
            <p className="text-sm text-cream/85 font-medium">{BRAND_CONFIG.tagline}</p>
            <p className="text-sm text-cream/70 max-w-sm leading-relaxed">
              A focused botanical skincare storefront crafted around Pure Aloe Vera Gel—lightweight daily care designed for modern skin routines.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ALOE GLOW on Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream/25 text-cream/85 hover:bg-cream hover:text-forest transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ALOE GLOW on Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream/25 text-cream/85 hover:bg-cream hover:text-forest transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                aria-label="Email ALOE GLOW"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream/25 text-cream/85 hover:bg-cream hover:text-forest transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-cream/65">
              Collection
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/product" className="text-cream/85 hover:text-cream transition-colors">
                  Pure Aloe Vera Gel
                </Link>
              </li>
              <li>
                <Link to="/product/soothing-aloe-hydrating-mist" className="text-cream/85 hover:text-cream transition-colors">
                  Aloe Hydrating Mist
                </Link>
              </li>
              <li>
                <Link to="/product/aloe-green-tea-gentle-cleanser" className="text-cream/85 hover:text-cream transition-colors">
                  Gentle Cleanser
                </Link>
              </li>
              <li>
                <Link to="/product/complete-botanical-trio-set" className="text-cream/85 hover:text-cream transition-colors">
                  Botanical Trio Set
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream/85 hover:text-cream transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Journal Guides Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-cream/65">
              Skincare Journal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {BLOG_POSTS.slice(0, 4).map((post) => (
                <li key={post.slug}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-cream/80 hover:text-cream transition-colors line-clamp-1"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Business Info Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-cream/65">
              Contact Details (Demo)
            </h3>
            <div className="text-sm text-cream/80 space-y-2 leading-relaxed">
              <p>{BRAND_CONFIG.businessInfo.studioName}</p>
              <p>
                {BRAND_CONFIG.businessInfo.addressLine1}
                <br />
                {BRAND_CONFIG.businessInfo.addressLine2}
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${BRAND_CONFIG.contactEmail}`}
                  className="underline decoration-cream/40 hover:decoration-cream"
                >
                  {BRAND_CONFIG.contactEmail}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/65">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</p>
          <p>Demonstration storefront with configurable demo pricing, reviews, and business details.</p>
        </div>
      </div>
    </footer>
  );
}
