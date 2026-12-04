import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { BotanicalImage } from '../components/BotanicalImage';
import { buildBreadcrumbSchema, SeoHead } from '../components/SeoHead';
import { BLOG_POSTS } from '../data/blogPosts';

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((post) => post.category)))],
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.shortDescription.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  return (
    <>
      <SeoHead
        title="Skincare Journal & Aloe Vera Guides | ALOE GLOW Blog"
        description="Explore skincare guides on how to use aloe vera gel daily, what to check before buying, and how to build a simple natural skincare routine."
        canonicalPath="/blog"
        ogType="website"
        schemas={[breadcrumbSchema]}
      />

      {/* Page Header */}
      <section className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              ALOE GLOW Editorial
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-forest">
              The Botanical Skincare Journal
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Practical, ingredient-first guides for building a calm, sustainable routine around Pure Aloe Vera Gel.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div className="relative w-full lg:max-w-sm">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="blog-search" className="sr-only">
                Search skincare articles
              </label>
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-linen text-sm text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-forest cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-beige rounded-xl border border-linen">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-forest text-cream'
                        : 'text-muted hover:text-forest'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          {filteredPosts.length === 0 ? (
            <div className="max-w-md mx-auto text-center py-16 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-forest">
                No matching articles found
              </h2>
              <p className="text-sm text-muted">
                Try adjusting your search keywords or viewing all skincare categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-5 py-2.5 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="rounded-2xl bg-cream border border-linen overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <Link to={`/blog/${post.slug}`} className="block aspect-[4/3] overflow-hidden bg-beige">
                      <BotanicalImage
                        src={post.image.src}
                        alt={post.image.alt}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    </Link>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span>{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={post.publishedIso}>{post.publishedAt}</time>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h2 className="font-display text-2xl font-semibold text-forest leading-snug">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="hover:text-sage transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="text-sm text-muted leading-relaxed">
                        {post.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
