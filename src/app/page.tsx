import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-4xl font-black tracking-tight text-black dark:text-white">
            Task & Project Management
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            A complete CRUD application built with React, Next.js, and TypeScript using MockAPI as a backend.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row w-full">
          <a
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-8 text-white transition-all hover:bg-blue-700 shadow-xl hover:shadow-blue-500/40 active:scale-95 font-bold text-lg"
            href="/dashboard"
          >
            Go to Task Dashboard →
          </a>
        </div>
      </main>
    </div>
  );
}
