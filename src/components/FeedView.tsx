import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Activity, MessageSquare, Plus, Search } from "lucide-react";
import { Confession } from "../types";

export function formatTimeAgo(dateString: string): string {
  const diff = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86450000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  return `${days}d ago`;
}

interface FeedViewProps {
  key?: string;
  confessions: Confession[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onLike: (id: string, e: React.MouseEvent) => void;
  onRelatable: (id: string, e: React.MouseEvent) => void;
  onSelectConfession: (c: Confession) => void;
  onNavigateToConfess: () => void;
  onViewFlagged: boolean;
}

export default function FeedView({
  confessions,
  searchQuery,
  setSearchQuery,
  onLike,
  onRelatable,
  onSelectConfession,
  onNavigateToConfess,
  onViewFlagged,
}: FeedViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Latest");

  // Vibe options matching the categories filter list
  const categories = ["Latest", "Crush", "Academic Stress", "Late Night", "Dorm Life", "Friendship", "Random"];

  // Filter based on selected category AND search query
  const filtered = confessions.filter((item) => {
    // Category match
    const categoryMatch =
      activeCategory === "Latest" || item.vibe.toLowerCase() === activeCategory.toLowerCase();

    // Query match
    const textMatch =
      !searchQuery ||
      item.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.vibe.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && textMatch;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-6 min-h-screen">
      {/* Welcome Hero Section inside feed */}
      <section className="mb-10 relative rounded-2xl overflow-hidden min-h-[220px] flex items-center p-8 bg-gradient-to-br from-[#122131]/60 to-[#0d1c2d]/90 border border-white/5 shadow-2xl">
        <div className="absolute top-[-30px] right-[-30px] w-48 h-48 bg-[#c4c1fb]/10 blur-[60px] rounded-full pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-[#c4c1fb] mb-2 tracking-tight">
            After-hours thoughts.
          </h2>
          <p className="font-sans text-sm md:text-base text-[#c8c5d0] leading-relaxed font-medium">
            The campus never sleeps. Share what's on your mind, completely anonymously, and find people who just get you.
          </p>
        </div>
      </section>

      {/* Live search input on mobile view */}
      <div className="md:hidden flex items-center bg-[#122131] rounded-full px-4 py-2 border border-white/5 mb-6">
        <Search className="text-[#928f9a] w-4 h-4 mr-2" />
        <input
          className="bg-transparent border-none outline-none text-xs w-full text-[#d4e4fa] placeholder-[#928f9a]"
          placeholder="Search secrets..."
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Horizontal Scrolling Filters */}
      <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar shrink-0 mb-8 select-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-[#1e1b4b] text-[#c4c1fb] border border-[#c4c1fb]/30"
                : "bg-[#0d1c2d] text-[#c8c5d0] hover:text-[#62dcad] border border-white/5 hover:border-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Confessions utilizing CSS columns for seamless responsive Masonry */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#122131]/30 rounded-2xl border border-white/5">
          <p className="text-[#928f9a] text-sm font-medium">No secrets found matching this filter.</p>
          <button
            onClick={onNavigateToConfess}
            className="mt-4 text-[#62dcad] hover:underline text-xs font-semibold"
          >
            Be the first to confess!
          </button>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:auto]">
          <AnimatePresence>
            {filtered.map((item) => {
              // Check if user is relatable clicked
              const isRelatable = item.relatableCount > 50; // just a visual style check
              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  onClick={() => onSelectConfession(item)}
                  className="mb-6 break-inside-avoid glass-card inner-glow rounded-2xl overflow-hidden flex flex-col cursor-pointer border border-white/10 hover:translate-y-[-4px] transition-transform"
                >
                  {/* Photo content attachment if exists */}
                  {item.imageUrl && (
                    <div className="relative h-48 w-full select-none overflow-hidden">
                      <img
                        className="w-full h-full object-cover opacity-60 hover:scale-105 duration-300 transition-transform"
                        referrerPolicy="no-referrer"
                        src={item.imageUrl}
                        alt="Campus aesthetic photo"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#051424] to-transparent"></div>
                      <div className="absolute bottom-4 left-6">
                        <span className="vibe-chip text-[#62dcad] px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold">
                          {item.vibe}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex flex-col gap-4">
                    {/* Top row with category vibe and time info */}
                    {!item.imageUrl && (
                      <div className="flex justify-between items-center select-none">
                        <span className="vibe-chip text-[#62dcad] px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold">
                          {item.vibe}
                        </span>
                        <span className="text-[#928f9a] text-[10px] font-semibold">
                          {formatTimeAgo(item.createdAt)}
                        </span>
                      </div>
                    )}

                    {item.imageUrl && (
                      <div className="flex justify-end pr-1 mt-[-8px] select-none">
                        <span className="text-[#928f9a] text-[10px] font-semibold">
                          {formatTimeAgo(item.createdAt)}
                        </span>
                      </div>
                    )}

                    {/* Confession monospaced core text */}
                    <p className="font-confession text-[17px] text-[#d4e4fa] leading-relaxed whitespace-pre-wrap select-text cursor-auto">
                      {item.text}
                    </p>

                    {/* Moderation safety label inside card if flagged */}
                    {item.isFlagged && (
                      <div className="p-3.5 bg-red-950/40 border border-red-500/20 text-[#ffdad6] text-xs leading-relaxed rounded-xl font-sans mt-2">
                        🚨 <strong className="font-bold">Content Filter Alert:</strong> Flagged as pending review or sensitive. Visible due to local draft mode.
                      </div>
                    )}

                    {/* Actions and counters overlay */}
                    <div className="flex items-center gap-6 pt-4 border-t border-white/5 text-[#c8c5d0] select-none shrink-0">
                      <button
                        onClick={(e) => onLike(item.id, e)}
                        className="flex items-center gap-2 hover:text-[#ffb4ab] transition-colors group cursor-pointer"
                      >
                        <Heart className="w-[18px] h-[18px] group-hover:scale-125 duration-150 transition-transform" />
                        <span className="text-xs font-bold leading-none">{item.likes}</span>
                      </button>

                      <button
                        onClick={(e) => onRelatable(item.id, e)}
                        className="flex items-center gap-2 hover:text-[#62dcad] transition-colors group cursor-pointer"
                      >
                        <Activity className="w-[18px] h-[18px] group-hover:scale-125 duration-150 transition-transform" />
                        <span className="text-xs font-bold leading-none">Relatable</span>
                      </button>

                      <div className="flex items-center gap-2 hover:text-[#c4c1fb] transition-colors cursor-pointer">
                        <MessageSquare className="w-[18px] h-[18px]" />
                        <span className="text-xs font-bold leading-none">{item.comments.length}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Floating Action Button exactly matching style requirements */}
      <button
        onClick={onNavigateToConfess}
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 w-14 h-14 bg-gradient-to-br from-[#c4c1fb] to-[#6f00be] text-[#2d2a5b] rounded-full shadow-[0_0_20px_rgba(196,191,251,0.4)] hover:shadow-[0_0_35px_rgba(196,191,251,0.7)] hover:scale-105 flex items-center justify-center active:scale-90 transition-all z-40 group cursor-pointer"
      >
        <Plus className="w-7 h-7" />
        <div className="absolute right-16 bg-[#1c2b3c] px-3.5 py-1.5 rounded-lg text-[11px] font-semibold tracking-wide text-[#d4e4fa] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 shadow-xl">
          Whisper something...
        </div>
      </button>
    </div>
  );
}
