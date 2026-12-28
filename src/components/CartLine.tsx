import { useCartStore } from '../store/cartStore';
import { QuantityControl } from './QuantityControl';
import { formatPrice } from '../utils/formatPrice';

interface CartLineProps {
  productId: number;
}

export function CartLine({ productId }: CartLineProps) {
  const item = useCartStore((state) => state.items[productId]);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  if (!item) {
    return null;
  }

  const { product, quantity } = item;

  return (
    <li className="cart-line">
      <img src={product.image} alt="" width={64} height={64} />
      <div className="cart-line-info">
        <h2 className="cart-line-title">{product.title}</h2>
        <p>{formatPrice(product.price)} each</p>
      </div>
      <QuantityControl
        label={product.title}
        quantity={quantity}
        onIncrement={() => increment(productId)}
        onDecrement={() => decrement(productId)}
        onChange={(value) => setQuantity(productId, value)}
      />
      <p className="cart-line-total">{formatPrice(product.price * quantity)}</p>
      <button
        type="button"
        className="link-button"
        aria-label={`Remove ${product.title}`}
        onClick={() => removeItem(productId)}
      >
        Remove
      </button>
    </li>
  );
}
