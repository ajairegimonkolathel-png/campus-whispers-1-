import { Bell, User, Search, ShieldAlert } from "lucide-react";

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export default function Header({
  currentTab,
  setTab,
  searchQuery,
  setSearchQuery,
}: HeaderProps) {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#051424]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(196,191,251,0.08)]">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <button
            onClick={() => setTab("welcome")}
            className="font-sans text-2xl font-extrabold text-[#c4c1fb] tracking-tighter hover:opacity-90 active:scale-95 transition-transform"
          >
            Campus Whispers
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#c8c5d0]">
            <button
              onClick={() => setTab("welcome")}
              className={`hover:text-[#62dcad] transition-colors py-1 ${
                currentTab === "welcome" ? "text-[#c4c1fb] border-b-2 border-[#c4c1fb]" : ""
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setTab("feed")}
              className={`hover:text-[#62dcad] transition-colors py-1 ${
                currentTab === "feed" ? "text-[#c4c1fb] border-b-2 border-[#c4c1fb]" : ""
              }`}
            >
              Feed
            </button>
            <button
              onClick={() => setTab("trending")}
              className={`hover:text-[#62dcad] transition-colors py-1 ${
                currentTab === "trending" ? "text-[#c4c1fb] border-b-2 border-[#c4c1fb]" : ""
              }`}
            >
              Trending & Stats
            </button>
            <button
              onClick={() => setTab("confess")}
              className={`hover:text-[#62dcad] transition-colors py-1 ${
                currentTab === "confess" ? "text-[#c4c1fb] border-b-2 border-[#c4c1fb]" : ""
              }`}
            >
              Confess
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {/* Top Bar Search in Feed Tab */}
          {currentTab === "feed" && (
            <div className="hidden md:flex items-center bg-[#122131] rounded-full px-4 py-1.5 border border-white/5 focus-within:border-[#c4c1fb]/30 transition-all">
              <Search className="text-[#928f9a] w-4 h-4 mr-2" />
              <input
                className="bg-transparent border-none outline-none text-xs w-44 text-[#d4e4fa] placeholder-[#928f9a]"
                placeholder="Search secrets..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}

          <button className="text-[#c8c5d0] hover:text-[#62dcad] transition-colors active:scale-95 duration-150 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-400 rounded-full animate-ping"></span>
          </button>
          <button className="text-[#c8c5d0] hover:text-[#62dcad] transition-colors active:scale-95 duration-150">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
