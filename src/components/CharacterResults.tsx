import { useCallback } from 'react';
import { Link } from 'react-router';
import { fetchCharacters } from '../api/charactersAPI';
import { useAsync } from '../hooks/useAsync';
import { Loader } from './Loader';
import { Pagination } from './Pagination';
import { CharacterList } from './CharacterList';

export function CharacterResults({ page, search }: { page: number; search: string }) {
  const load = useCallback(
    (signal: AbortSignal) => fetchCharacters(page, search, signal),
    [page, search],
  );
  const state = useAsync(load);

  if (state.status === 'loading') {
    return <Loader label="Loading characters…" />;
  }
  if (state.status === 'error') {
    return <p role="alert">{state.message}</p>;
  }
  if (state.data.results.length === 0) {
    return (
      <p>
        Nothing found. <Link to="/characters?page=1">Show all characters</Link>
      </p>
    );
  }
  return (
    <>
      <CharacterList characters={state.data.results} />
      <Pagination page={page} totalPages={state.data.info.pages} search={search} />
    </>
  );
}
