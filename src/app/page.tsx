import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-8 py-32 px-16 bg-white dark:bg-black">
        {/* Branding/Hero Section */}
        <div className="text-center flex flex-col items-center gap-6">
          <h1 className="text-5xl font-bold tracking-tight text-black dark:text-zinc-50">
            Welcome to FoodHub
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Fresh, delicious meals delivered straight to your door.
          </p>
        </div>

        {/* Action Button */}
        <Link
          href="/shop"
          className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-black px-8 text-white transition-all hover:scale-105 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 md:w-auto"
        >
          Enter Shop
        </Link>
      </main>
    </div>
  );
}
