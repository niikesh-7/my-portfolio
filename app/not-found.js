import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-4xl mx-auto px-6 md:px-10 pt-32 pb-24 text-center">
      <p className="font-mono text-xs text-gray-400 tracking-widest uppercase mb-4">
        404
      </p>
      <h1 className="text-3xl font-semibold mb-4">Page not found</h1>
      <p className="text-gray-600 mb-8">
        This page doesn&apos;t seem to exist.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition"
        >
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="px-6 py-3 border border-gray-300 rounded-full font-medium hover:border-black transition"
        >
          View Projects
        </Link>
      </div>
    </main>
  );
}
