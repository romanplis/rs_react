import { Link } from 'react-router';
import { useShallow } from 'zustand/react/shallow';
import { CartLine } from '../components/CartLine';
import { selectItemIds, selectTotal } from '../store/cartSelectors';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatPrice';

export function CartPage() {
  const ids = useCartStore(useShallow(selectItemIds));
  const total = useCartStore(selectTotal);
  const clear = useCartStore((state) => state.clear);

  return (
    <section aria-labelledby="cart-heading">
      <h1 id="cart-heading">Your cart</h1>

      {ids.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/">Browse products</Link>
        </p>
      ) : (
        <>
          <ul className="cart-list">
            {ids.map((id) => (
              <CartLine key={id} productId={id} />
            ))}
          </ul>
          <div className="cart-summary">
            <p className="cart-total">
              Total: <strong>{formatPrice(total)}</strong>
            </p>
            <button type="button" className="link-button" onClick={clear}>
              Clear cart
            </button>
          </div>
        </>
      )}
    </section>
  );
}
