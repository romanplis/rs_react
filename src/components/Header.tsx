import { Link, NavLink } from 'react-router';
import { CartBadge } from './CartBadge';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        Mini-shop
      </Link>
      <nav aria-label="Main" className="nav">
        <NavLink to="/" end>
          Catalog
        </NavLink>
        <NavLink to="/cart">
          Cart <CartBadge />
        </NavLink>
      </nav>
      <ThemeToggle />
    </header>
  );
}
