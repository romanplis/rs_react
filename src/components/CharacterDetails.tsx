import { useParams } from 'react-router';

export function CharacterDetails() {
  const { id } = useParams();
  return <h2>This is character {id}</h2>;
}
