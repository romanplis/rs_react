import { Navigate, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router';
import { buildListSearch, parsePage } from '../utils/listSearch';
import { SearchForm } from './SearchForm';
import { CharacterResults } from './CharacterResults';

export function Characters() {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const search = searchParams.get('search') ?? '';
  const page = parsePage(searchParams.get('page'));

  if (page === null) {
    return <Navigate to={{ pathname, search: buildListSearch(1, search) }} replace />;
  }

  function handleSearch(value: string) {
    void navigate({
      pathname: '/characters',
      search: buildListSearch(1, value),
    });
  }

  return (
    <>
      <h1>Characters</h1>
      <SearchForm key={search} initialValue={search} onSearch={handleSearch} />
      <div className="columns">
        <section className="master" aria-label="Character list">
          <CharacterResults page={page} search={search} />
        </section>
        <Outlet />
      </div>
    </>
  );
}
