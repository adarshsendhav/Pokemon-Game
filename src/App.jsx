import QuizHeader from "./components/QuizHeader";
import PokemonDisplay from "./components/PokemonDisplay";
import GameStatus from "./components/GameStatus";
import AnswerOptions from "./components/AnswerOptions";
import QuizFooter from "./components/QuizFooter";

export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#121417] p-4">
      <section
        aria-label="Pokémon Quiz"
        className="w-full max-w-md rounded-3xl bg-[#C61A1E] p-6 shadow-2xl ring-1 ring-white/15 transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-7"
      >
        <div className="flex flex-col gap-6">
          <QuizHeader />
          <PokemonDisplay />
          <GameStatus />
          <AnswerOptions />
          <QuizFooter />
        </div>
      </section>
    </main>
  );
}
