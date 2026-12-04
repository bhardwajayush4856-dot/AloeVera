import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { BotanicalImage } from '../components/BotanicalImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { BLOG_POSTS } from '../data/blogPosts';
import {
  BRAND_CONFIG,
  CATALOG_PRODUCTS,
  formatInr,
  HOME_FAQS,
  HOME_WHY_CHOOSE,
  MEDIA_ASSETS,
  PRODUCT_CONFIG,
  SAMPLE_REVIEWS,
} from '../data/storeConfig';

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const productCategories = useMemo(
    () => ['All', ...Array.from(new Set(CATALOG_PRODUCTS.map((p) => p.category)))],
    []
  );

  const visibleProducts = useMemo(() => {
    if (selectedCategory === 'All') return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const productSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: PRODUCT_CONFIG.name,
    description: PRODUCT_CONFIG.description,
    sku: PRODUCT_CONFIG.sku,
    brand: {
      '@type': 'Brand',
      name: BRAND_CONFIG.name,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: String(PRODUCT_CONFIG.defaultPriceInr),
      availability: 'https://schema.org/InStock',
      url: `${BRAND_CONFIG.productionDomain}/product`,
    },
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      setNewsletterSuccess(false);
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <SeoHead
        title="ALOE GLOW – Pure Aloe Vera Gel for Everyday Skincare"
        description="Discover ALOE GLOW Pure Aloe Vera Gel and botanical skincare essentials. Lightweight hydration for calm, refreshed, naturally radiant skin every day."
        canonicalPath="/"
        ogType="website"
        schemas={[productSchema, faqSchema]}
      />

      {/* 1. Hero Section */}
      <section className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <p className="text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-sage">
                {BRAND_CONFIG.tagline}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-forest leading-[1.08] tracking-tight">
                Nature&apos;s Goodness for Your Everyday Skincare.
              </h1>
              <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
                Centered around <strong className="font-semibold text-forest">{PRODUCT_CONFIG.name}</strong>—explore weightless aloe-powered hydration, gentle cleansers, cooling mists, and evening care crafted for calm daily skin routines.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/product"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-forest/25 text-forest text-sm font-medium hover:bg-beige transition-colors duration-200 whitespace-nowrap"
                >
                  Explore Collection
                </a>
              </div>

              <div className="pt-4 border-t border-linen flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
                <span>6 Botanical Skincare Essentials</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Starting at {formatInr(299)} (Demo Price)</span>
                <span aria-hidden="true">·</span>
                <span>Face, Body &amp; Hair Care</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="aspect-[4/3] lg:h-full rounded-3xl overflow-hidden border border-linen bg-beige shadow-sm">
                <BotanicalImage
                  src={MEDIA_ASSETS.primaryJar.src}
                  alt={MEDIA_ASSETS.primaryJar.alt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Featured Botanical Collection Grid */}
      <section id="collection" className="bg-beige/60 border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Botanical Collection
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
                Aloe-Powered Essentials for Every Step
              </h2>
              <p className="text-base text-muted">
                Build a calm morning and evening routine around our flagship Pure Aloe Vera Gel and complementary botanical formulas.
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-cream rounded-xl border border-linen self-start">
              {productCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'bg-forest text-cream' : 'text-muted hover:text-forest'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Aloe Glow */}
      <section id="why-aloe-glow" className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              The ALOE GLOW Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
              Why Choose Aloe Glow
            </h2>
            <p className="text-base text-muted">
              Calm, intentional cosmetic care built around pure botanical hydration instead of crowded shelves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOME_WHY_CHOOSE.map((item) => (
              <article
                key={item.index}
                className="p-8 rounded-2xl bg-beige/50 border border-linen space-y-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="font-display text-3xl font-semibold text-sage tabular-nums block">
                  {item.index}.
                </span>
                <h3 className="font-display text-2xl font-semibold text-forest">{item.title}</h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Product Highlights & Cosmetic Benefits */}
      <section className="bg-beige/40 border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-linen bg-beige">
                <BotanicalImage
                  src={MEDIA_ASSETS.gelTexture.src}
                  alt={MEDIA_ASSETS.gelTexture.alt}
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                  Signature Formula Highlights
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
                  Crystal-Clear Texture, Effortless Absorption
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  {PRODUCT_CONFIG.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {PRODUCT_CONFIG.highlights.map((highlight) => (
                  <div key={highlight.title} className="space-y-1.5 pt-3 border-t border-linen">
                    <h3 className="font-display text-xl font-semibold text-forest">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{highlight.detail}</p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/product"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage transition-colors"
                >
                  <span>Explore flagship Pure Aloe Vera Gel details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-linen">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                  Everyday Cosmetic Care
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
                  Designed for Daily Skin Comfort
                </h2>
              </div>
              <Link
                to="/blog/aloe-vera-gel-uses-and-skincare-tips"
                className="text-sm font-medium text-forest underline decoration-linen hover:decoration-forest underline-offset-4"
              >
                Read everyday usage tips
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Refreshes Dehydrated Skin',
                  description: 'Helps replenish surface moisture so skin feels supple, plump, and comfortable throughout the day.',
                },
                {
                  title: 'Soothes Warmth & Redness Feel',
                  description: 'Provides an immediate cooling touch that calms the sensation of skin tightness after sun or wind.',
                },
                {
                  title: 'Prepares Skin for Layering',
                  description: 'Creates a smooth, breathable hydration base beneath daily moisturizers, facial oils, or mineral sunscreen.',
                },
                {
                  title: 'Tames Dry Hair Ends & Scalp Dryness',
                  description: 'Works as a rinse-free smoothing veil on damp hair ends to reduce frizz feel without weighing hair down.',
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="p-6 rounded-2xl bg-sage-wash/70 border border-linen space-y-2.5"
                >
                  <h3 className="font-display text-xl font-semibold text-forest">{benefit.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sample Customer Testimonials */}
      <section className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Sample Customer Impressions (Demo Content)
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
                How Skincare Enthusiasts Layer Pure Aloe
              </h2>
            </div>
            <p className="text-xs text-muted max-w-sm">
              Note: Testimonials below are clearly marked sample entries demonstrating layout and customer feedback presentation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SAMPLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="p-8 rounded-2xl bg-beige/40 border border-linen flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-forest" aria-label={`Sample rating ${review.rating} out of 5`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-forest text-forest" />
                    ))}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-forest">{review.title}</h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">&ldquo;{review.quote}&rdquo;</p>
                </div>

                <div className="pt-4 border-t border-linen text-xs text-muted space-y-1">
                  <p className="font-semibold text-forest text-sm">{review.author}</p>
                  <p>
                    {review.location} <span aria-hidden="true">·</span> {review.skinType}
                  </p>
                  <p className="text-sage">{review.dateLabel}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Journal Preview + FAQs */}
      <section className="bg-beige/40 border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
                Common Questions About ALOE GLOW
              </h2>
            </div>
            <FaqAccordion items={HOME_FAQS} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                From the Journal
              </p>
              <h2 className="font-display text-3xl font-semibold text-forest">
                Skincare Guides
              </h2>
            </div>

            <div className="space-y-4">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="block p-5 rounded-2xl bg-cream border border-linen hover:border-sage transition-colors group"
                >
                  <div className="text-xs text-muted mb-1.5">
                    <span>{post.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{post.publishedAt}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-forest group-hover:text-sage transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted mt-1 line-clamp-2">{post.shortDescription}</p>
                </Link>
              ))}
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage transition-colors"
            >
              <span>Read all 5 skincare guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Newsletter Subscription */}
      <section className="bg-sage-wash border-b border-linen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              Stay Connected
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
              Botanical Routine Notes &amp; Seasonal Care
            </h2>
            <p className="text-sm sm:text-base text-muted max-w-xl mx-auto">
              Receive calm skincare guides, simple ingredient checklists, and ALOE GLOW demo launch updates.
            </p>
          </div>

          {newsletterSuccess ? (
            <div
              role="status"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cream border border-linen text-sm font-medium text-forest"
            >
              <Check className="w-4 h-4 text-forest" />
              <span>Thank you for subscribing to the ALOE GLOW journal (demo confirmation).</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="max-w-md mx-auto space-y-2"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="home-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-invalid={Boolean(newsletterError)}
                  className="flex-1 px-4 py-3 rounded-xl bg-cream border border-linen text-sm text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
              {newsletterError && (
                <p role="alert" className="text-xs text-red-700 text-left">
                  {newsletterError}
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
