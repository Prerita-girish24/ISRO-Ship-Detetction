export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          HarborIQ
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <button className="hover:text-cyan-400 transition">
            Dashboard
          </button>

          <button className="hover:text-cyan-400 transition">
            Ports
          </button>

          <button className="hover:text-cyan-400 transition">
            Analytics
          </button>

          <button className="hover:text-cyan-400 transition">
            AI Assistant
          </button>
        </div>

      </div>
    </nav>
  );
}