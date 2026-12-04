import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { BotanicalImage } from '../components/BotanicalImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProductCard } from '../components/ProductCard';
import { buildBreadcrumbSchema, SeoHead } from '../components/SeoHead';
import { useCart } from '../context/CartContext';
import {
  BRAND_CONFIG,
  CATALOG_PRODUCTS,
  formatInr,
  getProductBySlug,
  SAMPLE_REVIEWS,
} from '../data/storeConfig';

export function ProductPage() {
  const { slug } = useParams<{ slug?: string }>();
  const product = getProductBySlug(slug);
  const hasSizes = product.sizes.length > 0;

  const { addItem, buyNow } = useCart();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSizeId, setSelectedSizeId] = useState<string>(
    hasSizes ? product.sizes[0].id : 'standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset local gallery, selected size, and quantity when switching between products
  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedSizeId(product.sizes[0]?.id ?? 'standard');
    setQuantity(1);
    setAddedFeedback(false);
  }, [product.id, product.sizes]);

  const selectedSize = hasSizes
    ? product.sizes.find((s) => s.id === selectedSizeId) ?? product.sizes[0]
    : null;

  const activePriceInr = selectedSize ? selectedSize.priceInr : product.defaultPriceInr;
  const activeSizeLabel = selectedSize ? selectedSize.volume : 'Standard Edition';

  const otherProducts = CATALOG_PRODUCTS.filter((p) => p.id !== product.id);
  const canonicalPath = product.slug === 'pure-aloe-vera-gel' ? '/product' : `/product/${product.slug}`;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.gallery[0].src,
      sizeId: selectedSize ? selectedSize.id : 'standard',
      sizeLabel: activeSizeLabel,
      priceInr: activePriceInr,
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    buyNow({
      productId: product.id,
      name: product.name,
      image: product.gallery[0].src,
      sizeId: selectedSize ? selectedSize.id : 'standard',
      sizeLabel: activeSizeLabel,
      priceInr: activePriceInr,
      quantity,
    });
  };

  const productSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: BRAND_CONFIG.name,
    },
    offers: hasSizes
      ? product.sizes.map((size) => ({
          '@type': 'Offer',
          name: size.label,
          priceCurrency: 'INR',
          price: String(size.priceInr),
          availability: size.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
          url: `${BRAND_CONFIG.productionDomain}${canonicalPath}`,
        }))
      : {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: String(product.defaultPriceInr),
          availability: 'https://schema.org/InStock',
          url: `${BRAND_CONFIG.productionDomain}${canonicalPath}`,
        },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: product.name, path: canonicalPath },
  ]);

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: product.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title={`${product.name} – Shop Botanical Skincare`}
        description={`${product.shortSummary} Explore configurable INR demo pricing, ingredients, and cosmetic usage instructions at ALOE GLOW.`}
        canonicalPath={canonicalPath}
        ogType="product"
        schemas={[productSchema, breadcrumbSchema, faqSchema]}
      />

      {/* Breadcrumb & Quick Product Switcher Bar */}
      <div className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="text-xs text-muted flex items-center gap-2">
            <Link to="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/product" className="hover:text-forest transition-colors">
              Collection
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-forest font-medium">{product.shortTitle}</span>
          </nav>

          {/* Compact horizontal product switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CATALOG_PRODUCTS.map((item) => {
              const target = item.slug === 'pure-aloe-vera-gel' ? '/product' : `/product/${item.slug}`;
              const isCurrent = item.id === product.id;
              return (
                <Link
                  key={item.id}
                  to={target}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    isCurrent
                      ? 'bg-forest text-cream'
                      : 'text-muted hover:text-forest hover:bg-beige'
                  }`}
                >
                  {item.shortTitle}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Primary Contiguous Purchase Module */}
      <section className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Product Gallery */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-linen bg-beige">
                <BotanicalImage
                  src={product.gallery[selectedImageIdx]?.src ?? product.gallery[0].src}
                  alt={product.gallery[selectedImageIdx]?.alt ?? product.gallery[0].alt}
                  loading="eager"
                />
              </div>

              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((img, index) => {
                  const isSelected = index === selectedImageIdx;
                  return (
                    <button
                      key={`${product.id}-thumb-${index}`}
                      type="button"
                      onClick={() => setSelectedImageIdx(index)}
                      aria-label={`View product image ${index + 1}`}
                      aria-pressed={isSelected}
                      className={`aspect-[4/3] rounded-xl overflow-hidden border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-forest ring-2 ring-forest/20'
                          : 'border-linen opacity-80 hover:opacity-100'
                      }`}
                    >
                      <BotanicalImage src={img.src} alt={img.alt} loading="eager" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Purchase Details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-medium text-sage flex flex-wrap items-center gap-2">
                  <span>{BRAND_CONFIG.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>SKU {product.sku}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest leading-tight">
                  {product.name}
                </h1>

                <p className="text-sm sm:text-base font-medium text-sage">
                  {product.subtitle}
                </p>
              </div>

              {/* Price Display */}
              <div className="py-4 border-y border-linen flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-forest tabular-nums">
                    {formatInr(activePriceInr)}
                  </span>
                  <span className="text-xs text-muted">
                    Configurable demo price in INR
                  </span>
                </div>
                <span className="text-xs font-medium text-forest">
                  {selectedSize ? (selectedSize.inStock ? 'Available (Demo Stock)' : 'Out of Stock') : 'Available (Demo Stock)'}
                </span>
              </div>

              <p className="text-base text-muted leading-relaxed">
                {product.description}
              </p>

              {/* Size Selector */}
              {hasSizes && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-wider text-forest">
                      Select Size
                    </span>
                    <span className="text-muted">{activeSizeLabel}</span>
                  </div>
                  <div className={`grid gap-3 ${product.sizes.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                    {product.sizes.map((size) => {
                      const isActive = size.id === selectedSize?.id;
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => setSelectedSizeId(size.id)}
                          aria-pressed={isActive}
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isActive
                              ? 'border-forest bg-sage-wash text-forest'
                              : 'border-linen bg-white text-ink hover:border-sage'
                          }`}
                        >
                          <div className="flex items-center justify-between text-sm font-semibold">
                            <span>{size.label}</span>
                            <span className="tabular-nums">{formatInr(size.priceInr)}</span>
                          </div>
                          <p className="text-xs text-muted mt-0.5">{size.volume}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity & Primary CTAs */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                    Quantity
                  </span>
                  <div className="inline-flex items-center border border-linen rounded-xl bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-3 text-forest hover:bg-beige rounded-l-xl transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-5 text-sm font-semibold tabular-nums text-ink">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(product.maxQuantityPerOrder, q + 1))
                      }
                      aria-label="Increase quantity"
                      className="p-3 text-forest hover:bg-beige rounded-r-xl transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors cursor-pointer"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="inline-flex items-center justify-center py-3.5 px-6 rounded-xl border border-forest text-forest text-sm font-medium hover:bg-beige transition-colors cursor-pointer"
                  >
                    Buy Now (Demo Checkout)
                  </button>
                </div>

                <p className="text-xs text-muted">
                  Demo storefront checkout: no live payment gateway is attached. Click Buy Now to preview the complete order summary and receipt confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Cosmetic Uses */}
      <section className="bg-beige/60 border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Key Features
              </p>
              <h2 className="font-display text-3xl font-semibold text-forest">
                Thoughtful Everyday Formulation
              </h2>
            </div>

            <div className="space-y-4">
              {product.highlights.map((item) => (
                <div key={item.title} className="p-5 rounded-2xl bg-cream border border-linen">
                  <h3 className="font-display text-xl font-semibold text-forest">{item.title}</h3>
                  <p className="text-sm text-muted mt-1 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Cosmetic Uses
              </p>
              <h2 className="font-display text-3xl font-semibold text-forest">
                Everyday Routine Placement
              </h2>
            </div>

            <div className="p-7 rounded-2xl bg-cream border border-linen space-y-4">
              <ul className="space-y-4">
                {product.cosmeticUses.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                    <Check className="w-4 h-4 text-forest mt-1 shrink-0" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-linen">
                <Link
                  to="/blog/how-to-use-aloe-vera-gel-daily-skincare-routine"
                  className="text-sm font-semibold text-forest underline decoration-linen hover:decoration-forest underline-offset-4"
                >
                  Read the full Daily Routine Guide in our Skincare Journal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Configurable Ingredients & How To Use */}
      <section className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Ingredients (Configurable Template)
              </p>
              <h2 className="font-display text-3xl font-semibold text-forest">
                Clean Ingredient Transparency
              </h2>
              <p className="text-xs text-muted">{product.ingredientsConfig.note}</p>
            </div>

            <div className="divide-y divide-linen border-y border-linen">
              {product.ingredientsConfig.items.map((ing) => (
                <div key={ing.name} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-forest">{ing.name}</h3>
                    <p className="text-xs text-muted mt-0.5">{ing.role}</p>
                  </div>
                  <span className="text-xs text-sage shrink-0">{ing.originNote}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Application Instructions
              </p>
              <h2 className="font-display text-3xl font-semibold text-forest">
                How to Use
              </h2>
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4`}>
              {product.howToUse.map((step) => (
                <div key={step.step} className="p-5 rounded-2xl bg-sage-wash/70 border border-linen space-y-2">
                  <span className="font-display text-2xl font-semibold text-sage tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-forest">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.instruction}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Your Routine — More Products */}
      <section className="bg-beige/60 border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Complete Your Routine
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
                More Botanical Essentials from ALOE GLOW
              </h2>
            </div>
            <Link
              to="/#collection"
              className="text-sm font-medium text-forest underline decoration-linen hover:decoration-forest underline-offset-4"
            >
              View full collection
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Product FAQs */}
      <section className="bg-cream border-b border-linen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              Product Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={product.faqs} />
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="bg-beige/40 border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                Sample Reviews (Demo Content)
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest">
                Customer Feedback Showcase
              </h2>
            </div>
            <p className="text-xs text-muted max-w-sm">
              These reviews are demonstration sample entries and do not represent verified third-party customer submissions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SAMPLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="p-7 rounded-2xl bg-cream border border-linen flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1" aria-label={`Sample rating ${review.rating} out of 5`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-forest text-forest" />
                    ))}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-forest">{review.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{review.quote}</p>
                </div>

                <div className="pt-4 border-t border-linen text-xs text-muted">
                  <p className="font-semibold text-forest text-sm">{review.author}</p>
                  <p className="mt-0.5">
                    {review.location} <span aria-hidden="true">·</span> {review.skinType}
                  </p>
                  <p className="text-sage mt-0.5">{review.dateLabel}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
