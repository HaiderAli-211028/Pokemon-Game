import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Game rules:
 * - Best of 3 rounds.
 * - If any player wins 2 rounds in a row, they win immediately.
 * - If 3 rounds finish and scores tie, decide via random tiebreaker.
 */

export const useGameStore = create()(
  persist(
    (set, get) => ({
      step: "setup", // 'setup' | 'battle'
      players: {
        p1: { name: "", pokemon: null },
        p2: { name: "", pokemon: null },
      },
      rounds: [], // [{ round: 1, winner: 'p1'|'p2' }]
      scores: { p1: 0, p2: 0 },
      consecutiveWins: { p1: 0, p2: 0 },
      winner: null, // 'p1' | 'p2' | null
      winnerReason: "",

      setPlayers(players) {
        set({ players });
      },

      startBattle() {
        set({
          step: "battle",
          rounds: [],
          scores: { p1: 0, p2: 0 },
          consecutiveWins: { p1: 0, p2: 0 },
          winner: null,
          winnerReason: "",
        });
      },

      playNextRound() {
        const state = get();
        if (state.winner) return;

        const currentRound = state.rounds.length + 1;
        if (currentRound > 3) return;

        // Random winner
        const rnd = Math.random() < 0.5 ? "p1" : "p2";

        const newScores = { ...state.scores, [rnd]: state.scores[rnd] + 1 };
        // Update consecutive wins
        const newConsec = {
          p1: rnd === "p1" ? state.consecutiveWins.p1 + 1 : 0,
          p2: rnd === "p2" ? state.consecutiveWins.p2 + 1 : 0,
        };

        let winner = null;
        let winnerReason = "";

        // Early victory if two in a row
        if (newConsec[rnd] >= 2) {
          winner = rnd;
          winnerReason = "Won two rounds in a row";
        } else if (currentRound === 3) {
          // Decide after round 3 if no early victory
          if (newScores.p1 > newScores.p2) {
            winner = "p1";
            winnerReason = "Won the best of 3";
          } else if (newScores.p2 > newScores.p1) {
            winner = "p2";
            winnerReason = "Won the best of 3";
          } else {
            // Tie → random tiebreaker
            winner = Math.random() < 0.5 ? "p1" : "p2";
            winnerReason = "Tiebreaker";
          }
        }

        set({
          rounds: [...state.rounds, { round: currentRound, winner: rnd }],
          scores: newScores,
          consecutiveWins: newConsec,
          winner,
          winnerReason,
        });
      },

      resetGame() {
        set({
          step: "setup",
          players: {
            p1: { name: "", pokemon: null },
            p2: { name: "", pokemon: null },
          },
          rounds: [],
          scores: { p1: 0, p2: 0 },
          consecutiveWins: { p1: 0, p2: 0 },
          winner: null,
          winnerReason: "",
        });
      },

      resetBattle() {
        // const state = get();
        set({
          rounds: [],
          scores: { p1: 0, p2: 0 },
          consecutiveWins: { p1: 0, p2: 0 },
          winner: null,
          winnerReason: "",
        });
      },
    }),
    { name: "pokemon-battle-store" }
  )
);
