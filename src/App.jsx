import { useGameStore } from "./store/useGameStore";
import Setup from "./pages/Setup";
import Battle from "./pages/Battle";
import "./App.css";

export default function App() {
  const step = useGameStore((s) => s.step);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>
      <div className="relative max-w-6xl mx-auto px-4 py-6">
        <header className="flex items-center justify-between py-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center shadow-lg overflow-hidden">
              <img
                src="/ball.png"
                alt="Pokeball"
                className="w-full h-full object-contain filter drop-shadow-lg"
              />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Pokémon Battle Arena
              </h1>
              <p className="text-blue-200/80 text-sm font-medium">
                Best of 3 Rounds
              </p>
            </div>
          </div>
          <a
            className="text-xs text-blue-300/70 hover:text-blue-200 transition-colors px-3 py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20"
            href="https://pokeapi.co/"
            target="_blank"
            rel="noreferrer"
            title="Powered by PokéAPI"
          >
            Powered by PokéAPI
          </a>
        </header>

        {step === "setup" ? <Setup /> : <Battle />}
      </div>
    </div>
  );
}
