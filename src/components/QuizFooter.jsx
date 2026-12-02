import Pokeball from "./Pokeball";

export default function QuizFooter() {
  return (
    <footer className="group flex items-center justify-center gap-2 pt-1">
      <Pokeball size="sm" />
      <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-white/80 uppercase">
        GUESS THE POKÉMON
      </span>
    </footer>
  );
}
