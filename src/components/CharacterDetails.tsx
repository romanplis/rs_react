import { useCallback } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { fetchCharacter } from '../api/charactersAPI';
import { useAsync } from '../hooks/useAsync';
import { Loader } from './Loader';

export function CharacterDetails() {
  const { id = '' } = useParams();
  const { search } = useLocation();
  const load = useCallback((signal: AbortSignal) => fetchCharacter(id, signal), [id]);
  const state = useAsync(load);

  return (
    <aside className="details" aria-label="Character details">
      <Link to={{ pathname: '/characters', search }}>Close</Link>
      {state.status === 'loading' && <Loader label="Loading details…" />}
      {state.status === 'error' && <p role="alert">{state.message}</p>}
      {state.status === 'success' && (
        <>
          <img src={state.data.image} alt={state.data.name} width="300" height="300" />
          <h2>{state.data.name}</h2>
          <dl>
            <dt>Status</dt>
            <dd>{state.data.status}</dd>
            <dt>Species</dt>
            <dd>{state.data.species}</dd>
            <dt>Gender</dt>
            <dd>{state.data.gender}</dd>
            <dt>Origin</dt>
            <dd>{state.data.origin.name}</dd>
            <dt>Location</dt>
            <dd>{state.data.location.name}</dd>
            <dt>Episodes</dt>
            <dd>{state.data.episode.length}</dd>
          </dl>
        </>
      )}
    </aside>
  );
}
