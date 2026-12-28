import { Link } from 'react-router';
import { selectCount, selectTotal } from '../store/cartSelectors';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatPrice';

export function CartFlyout() {
  const count = useCartStore(selectCount);
  const total = useCartStore(selectTotal);

  return (
    <aside className="flyout" aria-label="Cart summary">
      {count === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <p>
            <strong>{count}</strong> {count === 1 ? 'item' : 'items'} · Total{' '}
            <strong>{formatPrice(total)}</strong>
          </p>
          <Link to="/cart" className="button">
            Go to cart
          </Link>
        </>
      )}
    </aside>
  );
}
