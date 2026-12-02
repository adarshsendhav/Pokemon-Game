import { useContext } from "react";
import PokeContext from "../context/PokeContext";

export default function QuizHeader() {

  const { questions } = useContext(PokeContext);

  return (
    <header className="flex w-full flex-col gap-2.5">
      <div className="flex items-center justify-between font-mono text-xs font-semibold tracking-widest text-white/95 uppercase">
        <span>QUESTION {questions} / 10</span>
        <span className="text-[#FFE4E6]/80">{questions * 10}%</span>
      </div>

      {/* <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1C232B] p-0.5 shadow-inner">
        <div
          className="h-full rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.65)] transition-all duration-500 ease-out"
          style={{ width: `${questions * 10}%` }}
        />
      </div> */}
    </header>
  );
}
