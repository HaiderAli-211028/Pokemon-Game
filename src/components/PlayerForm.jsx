import { useForm, Controller, useWatch } from "react-hook-form";
import { usePokemonListAll } from "../api/pokemon";
import VirtualPokemonSelect from "./VirtualPokemonSelect";

export default function PlayerForm({ onSubmit }) {
  const { data: pokemon = [], isLoading } = usePokemonListAll();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      p1Name: "",
      p1PokemonId: "",
      p2Name: "",
      p2PokemonId: "",
    },
  });

  const p1PokemonId = useWatch({ control, name: "p1PokemonId" });
  const p2PokemonId = useWatch({ control, name: "p2PokemonId" });

  const p1Preview = pokemon.find((p) => String(p.id) === String(p1PokemonId));
  const p2Preview = pokemon.find((p) => String(p.id) === String(p2PokemonId));

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid lg:grid-cols-2 gap-8"
    >
      {/* Player 1 */}
      <div className="pokemon-card card relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center shadow-lg">
            <span className="text-white text-sm font-bold">1</span>
          </div>
          <h2 className="font-bold text-xl text-white">Trainer Alpha</h2>
        </div>
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-200 mb-2 block">
              Trainer Name
            </span>
            <input
              className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 backdrop-blur-sm px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter trainer name..."
              {...register("p1Name", { required: "Trainer name required" })}
            />
            {errors.p1Name && (
              <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                <span>⚠️</span> {errors.p1Name.message}
              </p>
            )}
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-200 mb-2 block">
              Choose Pokémon
            </span>
            <Controller
              name="p1PokemonId"
              control={control}
              rules={{
                required: "Select your battle partner",
                validate: (v) =>
                  v !== p2PokemonId ||
                  "This Pokémon is already chosen by the other trainer",
              }}
              render={({ field }) => (
                <VirtualPokemonSelect
                  options={pokemon}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={
                    isLoading
                      ? "Loading Pokédex..."
                      : "Search and select your Pokémon..."
                  }
                  disabled={isLoading}
                  excludeIds={[p2PokemonId]}
                />
              )}
            />
            {errors.p1PokemonId && (
              <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                <span>⚠️</span> {errors.p1PokemonId.message}
              </p>
            )}
          </label>

          {p1Preview?.image && (
            <div className="mt-4 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl blur-xl"></div>
                <img
                  src={p1Preview.image}
                  alt={p1Preview.name}
                  className="relative w-32 h-32 object-contain filter drop-shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Player 2 */}
      <div className="pokemon-card card relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg">
            <span className="text-white text-sm font-bold">2</span>
          </div>
          <h2 className="font-bold text-xl text-white">Trainer Beta</h2>
        </div>
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-200 mb-2 block">
              Trainer Name
            </span>
            <input
              className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 backdrop-blur-sm px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              placeholder="Enter trainer name..."
              {...register("p2Name", { required: "Trainer name required" })}
            />
            {errors.p2Name && (
              <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                <span>⚠️</span> {errors.p2Name.message}
              </p>
            )}
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-200 mb-2 block">
              Choose Pokémon
            </span>
            <Controller
              name="p2PokemonId"
              control={control}
              rules={{
                required: "Select your battle partner",
                validate: (v) =>
                  v !== p1PokemonId ||
                  "This Pokémon is already chosen by the other trainer",
              }}
              render={({ field }) => (
                <VirtualPokemonSelect
                  options={pokemon}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={
                    isLoading
                      ? "Loading Pokédex..."
                      : "Search and select your Pokémon..."
                  }
                  disabled={isLoading}
                  excludeIds={[p1PokemonId]}
                />
              )}
            />
            {errors.p2PokemonId && (
              <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                <span>⚠️</span> {errors.p2PokemonId.message}
              </p>
            )}
          </label>

          {p2Preview?.image && (
            <div className="mt-4 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-2xl blur-xl"></div>
                <img
                  src={p2Preview.image}
                  alt={p2Preview.name}
                  className="relative w-32 h-32 object-contain filter drop-shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 flex justify-center pt-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 font-bold text-lg hover:from-orange-600 hover:to-red-700 active:scale-95 transition-all shadow-xl hover:shadow-2xl"
        >
          <span className="text-xl">⚔️</span>
          Enter Battle Arena
          <span className="text-xl">⚔️</span>
        </button>
      </div>
    </form>
  );
}
