export default function Home() {
  return (
    <main className="min-h-screen bg-[#020817] text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          IVYonare Hub
        </h1>

        <div className="flex gap-6">
          <a href="#" className="hover:text-cyan-400 transition">
            Home
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            Events
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            Competitions
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            Community
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">
        <h2 className="text-6xl font-extrabold">
          Welcome to
        </h2>

        <h1 className="text-7xl font-black text-cyan-400 mt-3">
          IVYonare Hub
        </h1>

        <p className="mt-8 max-w-3xl text-xl text-gray-300">
          One platform for ambitious students to discover competitions,
          hackathons, volunteering opportunities, scholarships, and connect
          with like-minded people.
        </p>

        <div className="mt-10 flex gap-6">
          <button className="rounded-xl bg-cyan-500 px-8 py-4 font-bold text-black hover:bg-cyan-400 transition">
            Explore Opportunities
          </button>

          <button className="rounded-xl border border-cyan-400 px-8 py-4 font-bold hover:bg-cyan-400 hover:text-black transition">
            Join Community
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-8 px-8 pb-24 md:grid-cols-3">
        <div className="rounded-2xl bg-[#0f172a] p-8">
          <h3 className="text-2xl font-bold text-cyan-400">
            🎯 Competitions
          </h3>
          <p className="mt-4 text-gray-300">
            Discover international olympiads, hackathons, and contests.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0f172a] p-8">
          <h3 className="text-2xl font-bold text-cyan-400">
            🌍 Volunteering
          </h3>
          <p className="mt-4 text-gray-300">
            Find volunteering opportunities and build your portfolio.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0f172a] p-8">
          <h3 className="text-2xl font-bold text-cyan-400">
            🚀 Scholarships
          </h3>
          <p className="mt-4 text-gray-300">
            Explore scholarships and university opportunities worldwide.
          </p>
        </div>
      </section>
    </main>
  );
}