function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold text-blue-600">
          
        </h1>

        <div className="flex gap-8">
          <button className="text-slate-600 hover:text-blue-600">
            Dashboard
          </button>

          <button className="text-slate-600 hover:text-blue-600">
            Watchlist
          </button>

          <button className="text-slate-600 hover:text-blue-600">
            Analysis
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;