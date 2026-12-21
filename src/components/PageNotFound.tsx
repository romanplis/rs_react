import { Link } from 'react-router';

export function PageNotFound() {
  return (
    <>
      <h1>404 - Page Not Found</h1>
      <Link to="/characters?page=1">Go back</Link>
    </>
  );
}
