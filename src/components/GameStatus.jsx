import { useContext } from "react";
import Pokeball from "./Pokeball";
import PokeContext from "../context/PokeContext";

export default function GameStatus() {

  const { life, score } = useContext(PokeContext)


  return (
    <section
      aria-label="Game status"
      className="flex w-full items-center justify-between rounded-lg border border-slate-700/60 bg-[#1C232B] px-4 py-3 shadow-inner transition-colors duration-200 hover:border-slate-600/80"
    >
      <div
        aria-label="3 chances remaining"
        className="flex items-center gap-2.5"
      >
        <Pokeball size="md" active={life > 2} />
        <Pokeball size="md" active={life > 1} />
        <Pokeball size="md" active={life > 0} />
      </div>

      <p className="font-mono text-sm tracking-[0.15em] text-[#F8FAFC]">
        SCORE: <span className="font-semibold text-[#7DD3FC]">{score}</span>
      </p>
    </section>
  );
}
