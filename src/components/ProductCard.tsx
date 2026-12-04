import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { type CatalogProduct, formatInr } from '../data/storeConfig';
import { BotanicalImage } from './BotanicalImage';

interface ProductCardProps {
  product: CatalogProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const defaultSize = product.sizes[0];
  const productPath = product.slug === 'pure-aloe-vera-gel' ? '/product' : `/product/${product.slug}`;

  const handleQuickAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.gallery[0].src,
      sizeId: defaultSize ? defaultSize.id : 'standard',
      sizeLabel: defaultSize ? defaultSize.volume : 'Standard Edition',
      priceInr: defaultSize ? defaultSize.priceInr : product.defaultPriceInr,
      quantity: 1,
    });
  };

  return (
    <article className="group rounded-2xl bg-cream border border-linen overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <Link to={productPath} className="block aspect-[4/3] overflow-hidden bg-beige">
          <BotanicalImage
            src={product.gallery[0].src}
            alt={product.gallery[0].alt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="p-6 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs text-muted">
            <span className="uppercase tracking-[0.1em] font-medium text-sage">
              {product.category}
            </span>
            <span className="tabular-nums">
              {defaultSize ? defaultSize.label : 'Standard'}
            </span>
          </div>

          <h3 className="font-display text-2xl font-semibold text-forest leading-snug">
            <Link to={productPath} className="hover:text-sage transition-colors">
              {product.shortTitle}
            </Link>
          </h3>

          <p className="text-sm text-muted leading-relaxed line-clamp-2">
            {product.shortSummary}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-linen/70 flex items-center justify-between gap-3">
        <div>
          <span className="text-[15px] font-semibold text-forest tabular-nums block">
            {formatInr(defaultSize ? defaultSize.priceInr : product.defaultPriceInr)}
          </span>
          <span className="text-[11px] text-muted">Demo INR price</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={productPath}
            className="px-3.5 py-2 rounded-lg border border-linen text-xs font-medium text-forest hover:bg-beige transition-colors whitespace-nowrap"
          >
            Details
          </Link>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.shortTitle} to bag`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-forest text-cream text-xs font-medium hover:bg-forest-deep transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
