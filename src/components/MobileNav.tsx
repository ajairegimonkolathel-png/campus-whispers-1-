import { Home, PlusCircle, TrendingUp, Compass } from "lucide-react";

interface MobileNavProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function MobileNav({ currentTab, setTab }: MobileNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-[#0d1c2d]/95 backdrop-blur-md border-t border-white/5 flex justify-around items-center px-4 py-2 pb-safe shadow-lg rounded-t-xl">
      <button
        onClick={() => setTab("welcome")}
        className={`flex flex-col items-center justify-center py-1 transition-all active:scale-90 ${
          currentTab === "welcome" ? "text-[#c4c1fb]" : "text-[#c8c5d0]"
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-semibold">Home</span>
      </button>

      <button
        onClick={() => setTab("feed")}
        className={`flex flex-col items-center justify-center py-1 transition-all active:scale-90 ${
          currentTab === "feed" ? "text-[#c4c1fb]" : "text-[#c8c5d0]"
        }`}
      >
        <Compass className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-semibold">Feed</span>
      </button>

      <button
        onClick={() => setTab("confess")}
        className={`flex flex-col items-center justify-center py-1 transition-all active:scale-90 ${
          currentTab === "confess" ? "text-[#c4c1fb]" : "text-[#c8c5d0]"
        }`}
      >
        <PlusCircle className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-semibold">Confess</span>
      </button>

      <button
        onClick={() => setTab("trending")}
        className={`flex flex-col items-center justify-center py-1 transition-all active:scale-90 ${
          currentTab === "trending" ? "text-[#c4c1fb]" : "text-[#c8c5d0]"
        }`}
      >
        <TrendingUp className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-semibold">Trending</span>
      </button>
    </nav>
  );
}
