"use client";

import { useEffect, useMemo, useState } from "react";
import { getSocket } from "@/lib/socket";
import type { Player, PublicState } from "@/lib/types";

function adjust(socketRoomCode: string, player: Player, amount: number) {
  getSocket().emit("admin:score_adjust", { roomCode: socketRoomCode, playerId: player.id, delta: amount });
}

export default function AdminPage() {
  const [state, setState] = useState<PublicState | null>(null);
  const [roomCodeInput, setRoomCodeInput] = useState("");
  const [error, setError] = useState("");
  const [socketReady, setSocketReady] = useState(false);

  useEffect(() => {
    const socket = getSocket();
    const onState = (nextState: PublicState) => setState(nextState);
    const onCreated = ({ state: s }: { roomCode: string; state: PublicState }) => setState(s);
    const onJoined = ({ state: s }: { state: PublicState }) => setState(s);
    const onError = (msg: string) => setError(msg);
    const onConnect = () => {
      setSocketReady(true);
      setError("");
    };
    const onDisconnect = () => setSocketReady(false);
    const onConnectError = () => {
      setSocketReady(false);
      setError("Socket not connected. Retry in a second.");
    };
    socket.on("state:update", onState);
    socket.on("room:created", onCreated);
    socket.on("room:joined", onJoined);
    socket.on("error:message", onError);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnectError);
    socket.connect();
    return () => {
      socket.off("state:update", onState);
      socket.off("room:created", onCreated);
      socket.off("room:joined", onJoined);
      socket.off("error:message", onError);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnectError);
    };
  }, []);

  const roomCode = state?.roomCode;
  const socket = getSocket();
  const currentRound = useMemo(() => (state ? state.rounds[state.currentRoundIndex - 1] : null), [state]);

  const createRoom = () => {
    if (!socket.connected) {
      socket.connect();
      setError("Connecting socket... tap Create Room again.");
      return;
    }
    socket.emit("room:create");
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-4 p-4">
      <h1 className="text-4xl font-black">Admin Producer Panel</h1>

      {!state && (
        <section className="grid gap-3 sm:grid-cols-2">
          <button
            onClick={createRoom}
            className="rounded-2xl bg-pink-500 p-5 text-2xl font-black text-white"
          >
            Create Room
          </button>
          <div className="game-card flex items-center gap-2 p-3">
            <input
              className="w-full rounded-lg bg-slate-900 p-3 text-xl uppercase"
              placeholder="Join existing code"
              value={roomCodeInput}
              onChange={(e) => setRoomCodeInput(e.target.value)}
            />
            <button
              className="rounded-lg bg-cyan-400 px-4 py-3 font-black text-black"
              onClick={() => socket.emit("room:join", { roomCode: roomCodeInput.toUpperCase(), role: "admin" })}
            >
              Join
            </button>
          </div>
          <p className={`text-sm ${socketReady ? "text-green-300" : "text-amber-300"}`}>
            Socket: {socketReady ? "Connected" : "Connecting..."}
          </p>
          {error && <p className="text-red-300">{error}</p>}
        </section>
      )}

      {state && roomCode && (
        <>
          <section className="game-card flex flex-wrap items-center gap-2 p-3">
            <span className="rounded bg-black/40 px-3 py-1 text-xl font-black">Room {roomCode}</span>
            <button
              onClick={() => socket.emit("admin:start_game", { roomCode })}
              className="rounded bg-cyan-400 px-3 py-2 font-black text-black"
            >
              Start Game
            </button>
            <button
              onClick={() => socket.emit("admin:next_round", { roomCode })}
              className="rounded bg-purple-400 px-3 py-2 font-black text-black"
            >
              Move to Round 2
            </button>
            <button
              onClick={() => socket.emit("admin:start_final", { roomCode })}
              className="rounded bg-yellow-300 px-3 py-2 font-black text-black"
            >
              Trigger Final Round
            </button>
            <button
              onClick={() => socket.emit("admin:open_final_answer", { roomCode })}
              className="rounded bg-amber-400 px-3 py-2 font-black text-black"
            >
              Open Final Answers
            </button>
            <button
              onClick={() => socket.emit("admin:end_game", { roomCode })}
              className="rounded bg-red-500 px-3 py-2 font-black"
            >
              End Game
            </button>
            <button onClick={() => socket.emit("admin:undo", { roomCode })} className="rounded bg-white/20 px-3 py-2 font-bold">
              Emergency Undo
            </button>
          </section>

          {state.phase === "board" && currentRound && (
            <section className="game-card p-3">
              <h2 className="mb-2 text-xl font-black">Open Question</h2>
              <div className="grid grid-cols-5 gap-2">
                {currentRound.board.map((column, categoryIndex) => (
                  <div key={categoryIndex} className="space-y-2">
                    <div className="rounded bg-black/30 p-2 text-center font-bold">{column[0].category}</div>
                    {column.map((cell, rowIndex) => (
                      <button
                        key={cell.id}
                        disabled={cell.used}
                        onClick={() => {
                          socket.emit("admin:open_question", { roomCode, categoryIndex, rowIndex });
                        }}
                        className={`w-full rounded p-3 text-xl font-black ${
                          cell.used ? "bg-slate-800 text-slate-500" : "bg-blue-700 text-yellow-200"
                        }`}
                      >
                        {cell.value}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}

          {state.phase === "question" && (
            <section className="grid gap-3 lg:grid-cols-2">
              <div className="game-card p-4">
                <h2 className="text-2xl font-black">Question Control</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() => socket.emit("admin:reset_buzzers", { roomCode })}
                    className="rounded bg-cyan-400 px-3 py-2 font-black text-black"
                  >
                    Reset Buzzers
                  </button>
                  <button
                    onClick={() => socket.emit("admin:set_timer", { roomCode, running: true })}
                    className="rounded bg-green-500 px-3 py-2 font-black"
                  >
                    Start Timer
                  </button>
                  <button
                    onClick={() => socket.emit("admin:set_timer", { roomCode, running: false })}
                    className="rounded bg-orange-500 px-3 py-2 font-black"
                  >
                    Stop Timer
                  </button>
                  <button
                    onClick={() => socket.emit("admin:reveal_answer", { roomCode })}
                    className="rounded bg-yellow-300 px-3 py-2 font-black text-black"
                  >
                    Reveal Answer
                  </button>
                  <button
                    onClick={() => socket.emit("admin:close_question", { roomCode })}
                    className="rounded bg-purple-500 px-3 py-2 font-black"
                  >
                    Close Question
                  </button>
                  <button
                    onClick={() => socket.emit("admin:skip_question", { roomCode })}
                    className="rounded bg-red-700 px-3 py-2 font-black"
                  >
                    Skip Question
                  </button>
                </div>
                <p className="mt-3 text-sm text-slate-200">
                  {state.activeQuestion ? `Answer: ${state.activeQuestion.answer}` : "No question open"}
                </p>
              </div>

              <div className="game-card p-4">
                <h2 className="text-2xl font-black">Judge Player</h2>
                <div className="space-y-2">
                  {state.players.map((p) => (
                    <div key={p.id} className="rounded bg-black/25 p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-black">{p.name}</span>
                        <span className="money">{p.score}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="rounded bg-green-600 px-2 py-1 text-sm font-black"
                          onClick={() => socket.emit("admin:judge", { roomCode, playerId: p.id, correct: true })}
                        >
                          Correct
                        </button>
                        <button
                          className="rounded bg-red-600 px-2 py-1 text-sm font-black"
                          onClick={() => socket.emit("admin:judge", { roomCode, playerId: p.id, correct: false })}
                        >
                          Incorrect
                        </button>
                        <button className="rounded bg-white/20 px-2 py-1 text-sm" onClick={() => adjust(roomCode, p, 100)}>
                          +100
                        </button>
                        <button className="rounded bg-white/20 px-2 py-1 text-sm" onClick={() => adjust(roomCode, p, -100)}>
                          -100
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="game-card p-3">
            <h3 className="mb-2 text-lg font-black">Lobby / Event Feed</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                {state.players.map((p) => (
                  <div key={p.id} className="flex justify-between rounded bg-black/25 px-3 py-2">
                    <span>{p.name}</span>
                    <span>{p.ready ? "Ready" : "Not ready"}</span>
                  </div>
                ))}
              </div>
              <div className="max-h-40 space-y-1 overflow-auto rounded bg-black/30 p-2 text-sm">
                {state.eventLog.map((line, i) => (
                  <p key={`${line}-${i}`}>{line}</p>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
