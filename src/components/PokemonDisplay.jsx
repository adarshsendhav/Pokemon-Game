import { useContext, useEffect } from "react";
import PokeContext from "../context/PokeContext";
import { fetchPokemon } from "../context/PokeService";

export default function PokemonDisplay() {

  const { pokemon, dispatch, score, life } = useContext(PokeContext)

  const getPokemon = async (id) => {
    const data = await fetchPokemon(id)
    dispatch({
      type: "FETCH_POKEMON",
      payload: data
    })
  }

  useEffect(() => {
    getPokemon(Math.floor(Math.random() * 200 + 1))
  }, [score, life])


  if (!pokemon) {
    return (
      <section
        aria-label="Pokémon silhouette"
        className="flex w-full items-center justify-center py-2"
      >
        <div className="group flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-2 border-[#F4F4F0] bg-[#D0DDD5] p-6 opacity-100 ring-2 ring-[#1D2128]/35 ring-inset transition-[border-color,opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#38BDF8] starting:opacity-0 motion-safe:starting:scale-95 motion-reduce:transition-[border-color,opacity] sm:h-56 sm:w-56 sm:p-7">
          <img
            src={"https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/029b8bd9-cb5a-41e4-9c7e-ee516face9bb/dayo3ow-7ac86c31-8b2b-4810-89f2-e6134caf1f2d.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wMjliOGJkOS1jYjVhLTQxZTQtOWM3ZS1lZTUxNmZhY2U5YmIvZGF5bzNvdy03YWM4NmMzMS04YjJiLTQ4MTAtODlmMi1lNjEzNGNhZjFmMmQuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.J4NeRgsK5XsiaDcl3AlvJIM-BM6_EvsFTzztFmBRVkk"}
            alt="Mystery Pokémon silhouette"
            draggable="false"
            className="pointer-events-none h-full w-full object-contain brightness-full select-none transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.04]"
          />
        </div>
      </section>

    )
  }


  if (score === 100) {
    return (
      <section
        aria-label="Pokémon silhouette"
        className="flex flex-col w-full items-center justify-center py-2"
      >
        <div className="group flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-2 border-[#F4F4F0] bg-[#D0DDD5] p-6 opacity-100 ring-2 ring-[#1D2128]/35 ring-inset transition-[border-color,opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#38BDF8] starting:opacity-0 motion-safe:starting:scale-95 motion-reduce:transition-[border-color,opacity] sm:h-56 sm:w-56 sm:p-7">
          <img
            src={"https://i.pinimg.com/originals/dc/35/fa/dc35faebb3d69c42d81fe341183a5b64.gif"}
            alt="Mystery Pokémon silhouette"
            draggable="false"
            className="rounded-full pointer-events-none h-full w-full object-contain brightness-full select-none transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.04]"
          />
        </div>
        <h1 className="text-2xl font-bold my-4 uppercase">You Won The Game!</h1>
      </section>
    )
  }
  if (life === 0) {
    return (
      <section
        aria-label="Pokémon silhouette"
        className="flex flex-col w-full items-center justify-center py-2"
      >
        <div className="group flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-2 border-[#F4F4F0] bg-[#D0DDD5] p-6 opacity-100 ring-2 ring-[#1D2128]/35 ring-inset transition-[border-color,opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#38BDF8] starting:opacity-0 motion-safe:starting:scale-95 motion-reduce:transition-[border-color,opacity] sm:h-56 sm:w-56 sm:p-7">
          <img
            src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPSYbTezXBLWTzE5Wjn7OOKKqd3PDmemgYOSFG6UpA6A&s=10"}
            alt="Mystery Pokémon silhouette"
            draggable="false"
            className="rounded-full pointer-events-none h-full w-full object-contain brightness-full select-none transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.04]"
          />
        </div>
        <h1 className="text-2xl font-bold my-4 uppercase">You Lost The Game!</h1>
      </section>
    )
  }




  return (
    <section
      aria-label="Pokémon silhouette"
      className="flex w-full items-center justify-center py-2"
    >
      <div className="group flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-2 border-[#F4F4F0] bg-[#D0DDD5] p-6 opacity-100 ring-2 ring-[#1D2128]/35 ring-inset transition-[border-color,opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#38BDF8] starting:opacity-0 motion-safe:starting:scale-95 motion-reduce:transition-[border-color,opacity] sm:h-56 sm:w-56 sm:p-7">
        <img
          src={pokemon?.image}
          alt="Mystery Pokémon silhouette"
          draggable="false"
          className="pointer-events-none h-full w-full object-contain brightness-full select-none transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.04]"
        />
      </div>
    </section>
  );
}
