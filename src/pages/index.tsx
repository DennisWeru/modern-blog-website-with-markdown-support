import { getSortedPostsData } from "../../lib/posts";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
        allPostsData,
    },
  };
}

export default function Home({ allPostsData }: { allPostsData: any[] }) {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} min-h-screen bg-zinc-50 font-sans text-black dark:bg-black dark:text-zinc-50`}
    >
      <main className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="mb-8 text-4xl font-bold tracking-tighter">
          The Jordan Blog
        </h1>
        <ul className="space-y-4">
          {allPostsData.map(({ id, date, title }) => (
            <li key={id} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <Link href={`/posts/${id}`} className="text-lg font-medium hover:text-orange-600">
                {title}
              </Link>
              <br />
              <small className="text-zinc-500">{date}</small>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

