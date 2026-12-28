import { selectCount } from '../store/cartSelectors';
import { useCartStore } from '../store/cartStore';

export function CartBadge() {
  const count = useCartStore(selectCount);
  return <span className="badge">{count}</span>;
}
