import { useContext } from 'react';
import AnswerButton from './AnswerButton';
import PokeContext from '../context/PokeContext';

export default function AnswerOptions() {

  const { pokemon, score, life } = useContext(PokeContext)

  if (score === 100 || life === 0) {
    return <></>
  }

  return (
    <section aria-label="Answer options" className="w-full">
      <div className="grid grid-cols-2 gap-3">
        {pokemon?.options.map((name) => (
          <AnswerButton key={name} label={name} />
        ))}
      </div>
    </section>
  );
}
