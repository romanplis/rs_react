import { memo } from 'react';
import { selectItemQuantity } from '../store/cartSelectors';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types';
import { QuantityControl } from './QuantityControl';
import { formatPrice } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const quantity = useCartStore(selectItemQuantity(product.id));
  const addItem = useCartStore((state) => state.addItem);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const setQuantity = useCartStore((state) => state.setQuantity);

  const titleId = `product-${product.id}-title`;

  return (
    <article className="card" aria-labelledby={titleId}>
      <img src={product.image} alt={product.title} loading="lazy" width={160} height={160} />
      <h2 id={titleId} className="card-title">
        {product.title}
      </h2>
      <p className="card-category">{product.category}</p>
      <p className="card-price">{formatPrice(product.price)}</p>
      {quantity === 0 ? (
        <button
          type="button"
          className="button"
          aria-label={`Add ${product.title} to cart`}
          onClick={() => addItem(product)}
        >
          Add to cart
        </button>
      ) : (
        <QuantityControl
          label={product.title}
          quantity={quantity}
          onIncrement={() => increment(product.id)}
          onDecrement={() => decrement(product.id)}
          onChange={(value) => setQuantity(product.id, value)}
        />
      )}
    </article>
  );
});
