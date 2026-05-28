import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center p-6 text-center">
      <h1 className="mb-3 text-5xl font-black tracking-tight">MOGUL JEOPARDY</h1>
      <p className="mb-8 max-w-2xl text-lg text-slate-200">
        One host screen, one admin control phone, unlimited contestant buzzers. Fast-paced party trivia with
        real-time lockouts and score drama.
      </p>
      <div className="grid w-full gap-4 sm:grid-cols-3">
        <Link href="/admin" className="game-card p-6 text-2xl font-bold hover:scale-[1.02]">
          Admin
        </Link>
        <Link href="/player" className="game-card p-6 text-2xl font-bold hover:scale-[1.02]">
          Player
        </Link>
        <Link href="/host" className="game-card p-6 text-2xl font-bold hover:scale-[1.02]">
          Host
        </Link>
      </div>
    </main>
  );
}
