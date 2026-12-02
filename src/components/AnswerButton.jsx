import { useContext } from "react";
import PokeContext from "../context/PokeContext";

export default function AnswerButton({ label }) {

  const { pokemon, dispatch } = useContext(PokeContext)

  const checkAnswer = (name) => {
    if (!pokemon) return;

    if (pokemon.name.toLowerCase() === name.toLowerCase()) {
      dispatch({
        type: "INCREASE_SCORE",
      });
    } else {
      dispatch({
        type: "DECREASE_LIFE",
      });
    }
  };

  return (
    <button
      onClick={() => checkAnswer(label)}
      type="button"
      className="w-full cursor-pointer rounded-xl border border-slate-700/80 bg-[#1C232B] px-4 py-3.5 text-center font-mono text-sm font-medium tracking-wide text-slate-100 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-sky-400/80 hover:bg-[#252F3A] hover:text-white hover:shadow-[0_6px_16px_rgba(56,189,248,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#C61A1E] active:translate-y-0 active:scale-[0.98] active:bg-[#171D24] active:shadow-inner sm:text-base"
    >
      {label}
    </button>
  );
}
