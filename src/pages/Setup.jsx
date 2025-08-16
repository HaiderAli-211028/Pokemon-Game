import { useGameStore } from "../store/useGameStore";
import { imageForId } from "../utils/image";
import { usePokemonListAll } from "../api/pokemon";
import PlayerForm from "../components/PlayerForm";

export default function Setup() {
  const setPlayers = useGameStore((s) => s.setPlayers);
  const startBattle = useGameStore((s) => s.startBattle);
  const { data: pokemon = [] } = usePokemonListAll();

  const handleSubmit = (values) => {
    // Find the selected Pokemon to get their names
    const p1Pokemon = pokemon.find(
      (p) => String(p.id) === String(values.p1PokemonId)
    );
    const p2Pokemon = pokemon.find(
      (p) => String(p.id) === String(values.p2PokemonId)
    );

    const players = {
      p1: {
        name: values.p1Name.trim(),
        pokemon: values.p1PokemonId
          ? {
              id: Number(values.p1PokemonId),
              name: p1Pokemon?.name || "", // Get the actual Pokemon name
              image: imageForId(Number(values.p1PokemonId)),
            }
          : null,
      },
      p2: {
        name: values.p2Name.trim(),
        pokemon: values.p2PokemonId
          ? {
              id: Number(values.p2PokemonId),
              name: p2Pokemon?.name || "", // Get the actual Pokemon name
              image: imageForId(Number(values.p2PokemonId)),
            }
          : null,
      },
    };

    console.log("Players being set:", players); // Debug log to verify names are included
    setPlayers(players);
    startBattle();
  };

  return (
    <section className="space-y-8">
      <div className="card card-glow">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
            <span className="text-white text-sm font-bold">⚙️</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Battle Setup</h2>
        </div>
        <p className="text-slate-300 leading-relaxed">
          Choose your fighters and prepare for an epic battle! Select unique
          Pokémon for each trainer and witness the ultimate showdown.
        </p>
      </div>
      <PlayerForm onSubmit={handleSubmit} />
    </section>
  );
}
