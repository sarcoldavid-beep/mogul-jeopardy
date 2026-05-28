"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { getSocket } from "@/lib/socket";
import type { PublicState } from "@/lib/types";

const initialCode = "";

export default function HostPage() {
  const [roomCode, setRoomCode] = useState(initialCode);
  const [connected, setConnected] = useState(false);
  const [state, setState] = useState<PublicState | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const socket = getSocket();
    const onState = (nextState: PublicState) => setState(nextState);
    const onJoined = ({ state: s }: { state: PublicState }) => setState(s);
    const onError = (msg: string) => setError(msg);
    socket.on("state:update", onState);
    socket.on("room:joined", onJoined);
    socket.on("error:message", onError);
    return () => {
      socket.off("state:update", onState);
      socket.off("room:joined", onJoined);
      socket.off("error:message", onError);
    };
  }, []);

  const winnerName = useMemo(() => {
    if (!state?.buzzWinnerId) return null;
    return state.players.find((p) => p.id === state.buzzWinnerId)?.name ?? null;
  }, [state]);

  const join = () => {
    if (!roomCode.trim()) return;
    setConnected(true);
    getSocket().emit("room:join", { roomCode: roomCode.trim().toUpperCase(), role: "host" });
  };

  if (!connected) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-4 p-6">
        <h1 className="text-4xl font-black">Host Display</h1>
        <input
          className="rounded-xl bg-slate-900 p-4 text-2xl uppercase tracking-[0.3em]"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value)}
          placeholder="ROOM CODE"
        />
        <button onClick={join} className="rounded-xl bg-cyan-400 p-4 text-xl font-black text-black">
          Connect Host Screen
        </button>
        {error && <p className="text-red-300">{error}</p>}
      </main>
    );
  }

  if (!state) return <main className="p-8 text-2xl">Syncing room...</main>;

  const round = state.rounds[state.currentRoundIndex - 1];

  return (
    <main className="min-h-screen p-5">
      <header className="mb-4 grid grid-cols-3 gap-3">
        <div className="game-card p-4 text-center text-xl font-extrabold">{round.title}</div>
        <div className="game-card p-4 text-center text-xl font-bold">Room {state.roomCode}</div>
        <div className="game-card p-4 text-center text-xl font-bold">{state.phase.toUpperCase()}</div>
      </header>

      <section className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {state.players.map((p) => (
          <div key={p.id} className="game-card p-3">
            <p className="truncate text-lg font-black">{p.name}</p>
            <p className="money text-3xl">{p.score}</p>
          </div>
        ))}
      </section>

      {state.phase === "board" && (
        <section className="grid grid-cols-5 gap-2">
          {round.board.map((column, categoryIndex) => (
            <div key={categoryIndex} className="space-y-2">
              <div className="game-card p-3 text-center text-base font-extrabold">{column[0].category}</div>
              {column.map((cell) => (
                <div
                  key={cell.id}
                  className={`game-card p-4 text-center text-3xl font-black ${
                    cell.used ? "opacity-25" : "text-yellow-300"
                  }`}
                >
                  {cell.used ? "USED" : cell.value}
                </div>
              ))}
            </div>
          ))}
        </section>
      )}

      {state.phase === "question" && state.activeQuestion && (
        <section className="game-card pulse mt-4 p-8 text-center">
          <p className="mb-2 text-2xl font-bold text-cyan-300">{state.activeQuestion.category}</p>
          <p className="money mb-6 text-5xl">{state.activeQuestion.value}</p>
          {state.activeQuestion.type === "image" && state.activeQuestion.image ? (
            <div className="mx-auto mb-4 max-w-4xl">
              <p className="mb-3 text-3xl font-extrabold leading-tight">{state.activeQuestion.prompt}</p>
              <Image
                src={state.activeQuestion.image}
                alt="Image question"
                width={1000}
                height={700}
                className="mx-auto max-h-[65vh] w-auto rounded-xl border-2 border-white/30 object-contain"
              />
            </div>
          ) : state.activeQuestion.type === "lyrics" ? (
            <p className="mx-auto max-w-4xl whitespace-pre-line text-5xl font-black leading-[1.2] tracking-wide text-pink-200">
              {state.activeQuestion.prompt}
            </p>
          ) : (
            <p className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight">{state.activeQuestion.prompt}</p>
          )}

          {state.activeQuestion.answerRevealed && (
            <p className="mt-6 text-3xl font-black text-yellow-200">ANSWER: {state.activeQuestion.answer}</p>
          )}
          <div className="mt-8 text-3xl font-black">
            {winnerName ? `FIRST BUZZ: ${winnerName}` : state.buzzOpen ? "BUZZERS LIVE" : "LOCKED"}
          </div>
        </section>
      )}

      {(state.phase === "final_wager" || state.phase === "final_answer" || state.phase === "ended") && (
        <section className="game-card mt-4 p-8 text-center">
          <p className="text-lg font-bold text-pink-300">FINAL ROUND</p>
          <h2 className="mt-2 text-4xl font-black">{state.finalPrompt}</h2>
        </section>
      )}
    </main>
  );
}
