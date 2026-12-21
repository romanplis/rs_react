import { NavLink, useLocation } from 'react-router';
import type { Character } from '../api/charactersAPI';

export function CharacterList({ characters }: { characters: Character[] }) {
  const { search } = useLocation();

  return (
    <ul className="list" aria-label="Characters">
      {characters.map(({ id, name, species, image }) => (
        <li key={id}>
          {/* Keep ?page and ?search so that the list stays the same beside the details. */}
          <NavLink className="card" to={{ pathname: `/characters/${id}`, search }}>
            <img src={image} alt="" width="64" height="64" />
            <span>
              <strong>{name}</strong>
              <small>{species}</small>
            </span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
