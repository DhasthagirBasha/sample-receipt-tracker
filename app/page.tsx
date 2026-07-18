import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-10 w-full max-w-lg text-center">

        <h1 className="text-4xl font-bold text-blue-700">
          Sample Receipt Tracker
        </h1>

        <p className="mt-3 text-gray-600">
          Cholera Sero survey Sample Collection
        </p>

        <Link
          href="/receive"
          className="mt-10 inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
        >
          Start Sample Collection
        </Link>

      </div>
    </main>
  );
}