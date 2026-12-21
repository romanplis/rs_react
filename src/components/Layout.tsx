import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <>
      <header className="header">
        <nav>
          <NavLink to="/characters">Characters</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
