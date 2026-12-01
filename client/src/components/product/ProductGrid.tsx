import type { Product } from '@/types/catalog';
import { useStaggeredReveal } from '@/components/motion/useStaggeredReveal';
import { ProductCard } from './ProductCard';

/**
 * Product grid with the staggered rise entrance (D-032, D-053): each <li> stays in place for the
 * viewport trigger, and the wrapper inside it fades in while rising a few pixels.
 */
export function ProductGrid({ products }: { products: Product[] }) {
  const listRef = useStaggeredReveal<HTMLUListElement>(products.map((p) => p.id));
  return (
    <ul
      ref={listRef}
      className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 xl:grid-cols-4"
    >
      {products.map((p) => (
        <li key={p.id} data-reveal-key={p.id}>
          <div>
            <ProductCard product={p} />
          </div>
        </li>
      ))}
    </ul>
  );
}
