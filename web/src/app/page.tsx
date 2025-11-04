import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6 rounded-xl bg-white p-10 text-center shadow-sm dark:bg-zinc-900">
        <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">Hey ??</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          This Next.js app is live. Check the health endpoint below.
        </p>
        <a
          href="/api/health"
          className="rounded-full bg-black px-6 py-3 text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200"
        >
          View /api/health
        </a>
      </main>
    </div>
  );
}
