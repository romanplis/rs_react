import { Link } from 'react-router';
import { buildListSearch } from '../utils/listSearch';

interface PaginationProps {
  page: number;
  totalPages: number;
  search: string;
}

export function Pagination({ page, totalPages, search }: PaginationProps) {
  const linkTo = (target: number) => ({
    pathname: '/characters',
    search: buildListSearch(target, search),
  });

  return (
    <nav className="pagination" aria-label="Pagination">
      {page > 1 && <Link to={linkTo(page - 1)}>Previous</Link>}
      <span>
        Page {page} of {totalPages}
      </span>
      {page < totalPages && <Link to={linkTo(page + 1)}>Next</Link>}
    </nav>
  );
}
