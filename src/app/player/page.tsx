"use client";

import { useEffect, useMemo, useState } from "react";
import { getSocket } from "@/lib/socket";
import type { PublicState } from "@/lib/types";

export default function PlayerPage() {
  const [roomCode, setRoomCode] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<PublicState | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [wager, setWager] = useState("");
  const [finalAnswer, setFinalAnswer] = useState("");
  const [buzzed, setBuzzed] = useState(false);

  useEffect(() => {
    const socket = getSocket();
    const onState = (nextState: PublicState) => {
      setState(nextState);
      if (!nextState.buzzWinnerId) setBuzzed(false);
    };
    const onJoined = ({ playerId: pid, state: s }: { playerId?: string; state: PublicState }) => {
      setState(s);
      if (pid) setPlayerId(pid);
    };
    const onError = (msg: string) => setError(msg);
    const onBuzzSfx = () => {
      const audio = new Audio("data:audio/wav;base64,UklGRlQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YTAAAAA=");
      void audio.play().catch(() => {});
    };
    socket.on("state:update", onState);
    socket.on("room:joined", onJoined);
    socket.on("error:message", onError);
    socket.on("sfx:buzz", onBuzzSfx);
    return () => {
      socket.off("state:update", onState);
      socket.off("room:joined", onJoined);
      socket.off("error:message", onError);
      socket.off("sfx:buzz", onBuzzSfx);
    };
  }, []);

  const me = useMemo(() => state?.players.find((p) => p.id === playerId) ?? null, [state, playerId]);
  const isMyBuzz = Boolean(state?.buzzWinnerId && state.buzzWinnerId === playerId);
  const canBuzz = Boolean(state?.phase === "question" && state.buzzOpen && !state.buzzWinnerId && !buzzed);

  const join = () => {
    getSocket().emit("room:join", { roomCode: roomCode.toUpperCase(), role: "player", name });
  };

  const submitWager = () => {
    if (!state) return;
    getSocket().emit("player:final_wager", { roomCode: state.roomCode, amount: Number(wager || 0) });
  };

  const submitAnswer = () => {
    if (!state) return;
    getSocket().emit("player:final_answer", { roomCode: state.roomCode, answer: finalAnswer });
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col gap-4 p-4">
      {!state && (
        <section className="game-card space-y-3 p-5">
          <h1 className="text-4xl font-black">Join as Player</h1>
          <input
            className="w-full rounded-lg bg-slate-900 p-3 text-xl uppercase"
            placeholder="ROOM CODE"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
          />
          <input
            className="w-full rounded-lg bg-slate-900 p-3 text-xl"
            placeholder="YOUR NAME"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={join} className="w-full rounded-xl bg-cyan-300 p-4 text-2xl font-black text-black">
            Join Room
          </button>
          {error && <p className="text-red-300">{error}</p>}
        </section>
      )}

      {state && me && (
        <>
          <section className="game-card flex items-center justify-between p-4">
            <div>
              <p className="text-xl font-black">{me.name}</p>
              <p className="text-sm text-slate-300">
                Room {state.roomCode} | {state.phase}
              </p>
            </div>
            <p className="money text-4xl">{me.score}</p>
          </section>

          {state.phase === "lobby" && (
            <button
              onClick={() => getSocket().emit("player:ready", { roomCode: state.roomCode, ready: !me.ready })}
              className="rounded-xl bg-pink-500 p-5 text-3xl font-black"
            >
              {me.ready ? "READY!" : "Tap to Ready Up"}
            </button>
          )}

          {state.phase === "question" && (
            <button
              onClick={() => {
                setBuzzed(true);
                getSocket().emit("player:buzz", { roomCode: state.roomCode });
              }}
              disabled={!canBuzz}
              className={`rounded-3xl p-10 text-5xl font-black transition ${
                canBuzz ? "pulse bg-yellow-300 text-black" : "bg-slate-700 text-slate-300"
              }`}
            >
              {isMyBuzz ? "YOU BUZZED FIRST!" : canBuzz ? "BUZZ!" : "LOCKED"}
            </button>
          )}

          {state.phase === "final_wager" && (
            <section className="game-card space-y-3 p-4">
              <h2 className="text-2xl font-black">Final Wager</h2>
              <input
                className="w-full rounded bg-slate-900 p-3 text-2xl"
                type="number"
                value={wager}
                onChange={(e) => setWager(e.target.value)}
              />
              <button onClick={submitWager} className="rounded bg-green-500 p-3 text-xl font-black">
                Submit Wager
              </button>
            </section>
          )}

          {state.phase === "final_answer" && (
            <section className="game-card space-y-3 p-4">
              <h2 className="text-2xl font-black">Private Final Answer</h2>
              <textarea
                className="min-h-24 w-full rounded bg-slate-900 p-3"
                value={finalAnswer}
                onChange={(e) => setFinalAnswer(e.target.value)}
              />
              <button onClick={submitAnswer} className="rounded bg-purple-500 p-3 text-xl font-black">
                Lock Answer
              </button>
            </section>
          )}
        </>
      )}
    </main>
  );
}
