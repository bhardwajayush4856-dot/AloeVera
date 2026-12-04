import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { BotanicalImage } from '../components/BotanicalImage';
import { buildBreadcrumbSchema, SeoHead } from '../components/SeoHead';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogPosts';
import { BRAND_CONFIG, formatInr, PRODUCT_CONFIG } from '../data/storeConfig';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <section className="bg-cream py-24 px-4">
        <div className="max-w-xl mx-auto text-center space-y-5">
          <h1 className="font-display text-4xl font-semibold text-forest">Article Not Found</h1>
          <p className="text-base text-muted">
            The skincare guide you are looking for may have moved. Browse all five guides in the ALOE GLOW journal.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedIso,
    author: {
      '@type': 'Organization',
      name: BRAND_CONFIG.name,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND_CONFIG.name,
    },
    mainEntityOfPage: `${BRAND_CONFIG.productionDomain}/blog/${post.slug}`,
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <SeoHead
        title={post.seoTitle}
        description={post.seoDescription}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        schemas={[articleSchema, breadcrumbSchema]}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-cream border-b border-linen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb" className="text-xs text-muted flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/blog" className="hover:text-forest transition-colors">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-forest font-medium truncate">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Content */}
      <article className="bg-cream border-b border-linen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <span className="font-medium text-sage">{post.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedIso}>{post.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-forest leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {post.intro}
            </p>
          </header>

          <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-linen bg-beige">
            <BotanicalImage src={post.image.src} alt={post.image.alt} loading="eager" />
          </div>

          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-forest">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-base text-ink/90 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.subheadings && (
                  <div className="space-y-4 pt-2">
                    {section.subheadings.map((sub) => (
                      <div key={sub.title} className="p-5 rounded-2xl bg-beige/60 border border-linen space-y-1.5">
                        <h3 className="font-display text-xl font-semibold text-forest">{sub.title}</h3>
                        <p className="text-sm sm:text-base text-muted leading-relaxed">{sub.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Key Takeaways */}
            <aside className="p-7 rounded-2xl bg-sage-wash border border-linen space-y-4">
              <h2 className="font-display text-2xl font-semibold text-forest">Key Takeaways</h2>
              <ul className="space-y-2.5">
                {post.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-ink">
                    <Check className="w-4 h-4 text-forest mt-1 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Internal Product Linking Box */}
            <aside className="p-7 rounded-2xl bg-forest text-cream flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cream/70">
                  Featured Skincare Essential
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-cream">
                  {PRODUCT_CONFIG.name}
                </h2>
                <p className="text-sm text-cream/80 max-w-lg">
                  Lightweight daily botanical hydration starting at{' '}
                  <span className="tabular-nums font-medium">{formatInr(PRODUCT_CONFIG.defaultPriceInr)}</span> (demo pricing).
                </p>
              </div>
              <Link
                to="/product"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cream text-forest text-sm font-semibold hover:bg-beige transition-colors whitespace-nowrap shrink-0"
              >
                <span>Shop Product</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Guides */}
      <section className="bg-beige/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-forest">
              Continue Reading
            </h2>
            <Link to="/blog" className="text-sm font-medium text-forest hover:text-sage transition-colors">
              View all articles
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                to={`/blog/${related.slug}`}
                className="p-6 rounded-2xl bg-cream border border-linen hover:border-sage transition-colors space-y-2"
              >
                <div className="text-xs text-muted">
                  <span>{related.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{related.publishedAt}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-forest">{related.title}</h3>
                <p className="text-sm text-muted line-clamp-2">{related.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
