import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Heart, MessageSquare, FlameKindling, Sparkles, TrendingUp, BarChart3, Fingerprint, RefreshCw } from "lucide-react";
import { Confession, WeeklyStats } from "../types";

interface TrendingViewProps {
  key?: string;
  confessions: Confession[];
  onLike: (id: string, e: React.MouseEvent) => void;
  onSelectConfession: (c: Confession) => void;
  apiStats: any;
  refetchStats: () => void;
}

export default function TrendingView({
  confessions,
  onLike,
  onSelectConfession,
  apiStats,
  refetchStats,
}: TrendingViewProps) {
  const [filterPeriod, setFilterPeriod] = useState<"24h" | "all">("24h");
  const [isLoading, setIsLoading] = useState(false);

  // Derive hot items based on top likes count!
  const sortedWhispers = [...confessions].sort((a, b) => b.likes - a.likes);

  // #1 Hottest item
  const hottestItem = sortedWhispers[0];
  // #2 and #3 items
  const rand2 = sortedWhispers[1];
  const rand3 = sortedWhispers[2];
  // #4 item
  const rand4 = sortedWhispers[3];

  // remaining small ones (#5, #6, #7)
  const remaining = sortedWhispers.slice(4, 7);

  // Load stats from parent prop or define beautiful mock defaults
  const stats = apiStats || {
    totalWhispers: confessions.length,
    newWhispersCount: 1248,
    globalMood: "Wistful",
    moodDescription: "The collective mind of campus is a twilight sea of quiet connection and soft longing.",
    anonymityRate: 100,
    topContributorName: "Night_Owl_24",
    topContributorPosts: 14,
    categoryStats: [
      { name: "#Crushes", count: "4.2k" },
      { name: "#LibraryGossip", count: "2.1k" },
      { name: "#Professors", count: "1.8k" },
      { name: "#FinalsPanic", count: "1.5k" },
      { name: "#RoommateRants", count: "982" }
    ]
  };

  const handleRefresh = () => {
    setIsLoading(true);
    refetchStats();
    setTimeout(() => {
      setIsLoading(false);
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-7xl mx-auto px-4 md:px-6 py-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Trending Whispers Feeds */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center justify-between flex-wrap gap-4 select-none mb-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-[#c4c1fb] w-7 h-7" />
              <h2 className="font-sans text-2xl md:text-3xl font-extrabold text-[#c4c1fb] tracking-tight">
                Trending Now
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={handleRefresh}
                className={`p-2 rounded-lg bg-[#122131] hover:bg-[#1c2b3c] border border-white/5 active:scale-95 transition-all text-[#928f9a] hover:text-[#c4c1fb] ${
                  isLoading ? "animate-spin text-[#c4c1fb]" : ""
                }`}
                title="AI Vibe Sync"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              <div className="flex bg-[#0d1c2d] rounded-xl p-1 border border-white/5 font-semibold text-xs text-[#c8c5d0]">
                <button
                  onClick={() => setFilterPeriod("24h")}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                    filterPeriod === "24h" ? "bg-[#c4c1fb] text-[#2d2a5b]" : "hover:text-[#c4c1fb]"
                  }`}
                >
                  Last 24h
                </button>
                <button
                  onClick={() => setFilterPeriod("all")}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                    filterPeriod === "all" ? "bg-[#c4c1fb] text-[#2d2a5b]" : "hover:text-[#c4c1fb]"
                  }`}
                >
                  All Time
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            
            {/* Top 1 Whisper exactly styled matching Screen 3 */}
            {hottestItem && (
              <article
                onClick={() => onSelectConfession(hottestItem)}
                className="glass-card relative rounded-2xl p-6 md:p-8 border-l-4 border-[#c4c1fb] shadow-[0_0_25px_rgba(196,191,251,0.08)] cursor-pointer group overflow-hidden"
              >
                {/* Subtle overlay elements */}
                <div className="absolute top-0 right-0 p-4 select-none">
                  <span className="bg-gradient-to-r from-[#c4c1fb] to-[#ddb7ff] text-[#2d2a5b] px-3.5 py-1.5 rounded-full text-[10px] font-extrabold tracking-wider shadow-lg flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-current" />
                    #1 HOTTEST
                  </span>
                </div>

                <div className="mb-4 select-none">
                  <span className="text-[#62dcad] border border-[#62dcad]/35 bg-[#62dcad]/5 px-2.5 py-1 rounded text-[10px] font-bold tracking-widest uppercase">
                    {hottestItem.vibe}
                  </span>
                </div>

                <p className="font-confession text-lg md:text-[22px] leading-relaxed mb-6 text-[#c4c1fb] font-medium max-w-[85%] whitespace-pre-wrap select-text cursor-auto">
                  "{hottestItem.text}"
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-white/5 text-[#c8c5d0] select-none text-xs">
                  <div className="flex gap-4">
                    <button
                      onClick={(e) => onLike(hottestItem.id, e)}
                      className="flex items-center gap-1.5 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="font-bold">{hottestItem.likes}</span>
                    </button>
                    <div className="flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4" />
                      <span className="font-bold">{hottestItem.comments.length}</span>
                    </div>
                  </div>
                  <span className="text-[#928f9a] font-medium">Hottest of the hour</span>
                </div>
              </article>
            )}

            {/* Grid for #2 and #3 Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rand2 && (
                <article
                  onClick={() => onSelectConfession(rand2)}
                  className="glass-card rounded-2xl p-6 relative flex flex-col justify-between cursor-pointer border border-white/5 min-h-[200px]"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4 select-none">
                      <span className="text-[#c4c1fb] border border-[#c4c1fb]/20 bg-[#c4c1fb]/5 px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wider uppercase">
                        {rand2.vibe}
                      </span>
                      <span className="text-[#928f9a]/60 text-xs font-black italic">#2</span>
                    </div>
                    <p className="font-confession text-sm text-[#d4e4fa] leading-relaxed mb-4 whitespace-pre-wrap select-text cursor-auto">
                      "{rand2.text}"
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[#c8c5d0] select-none text-xs">
                    <div className="flex gap-3">
                      <button
                        onClick={(e) => onLike(rand2.id, e)}
                        className="flex items-center gap-1 hover:text-red-400 cursor-pointer"
                      >
                        <Heart className="w-4 h-4" />
                        <span className="font-bold">{rand2.likes}</span>
                      </button>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        <span className="font-bold">{rand2.comments.length}</span>
                      </div>
                    </div>
                    <span className="text-[#928f9a] font-medium">Trending hot</span>
                  </div>
                </article>
              )}

              {rand3 && (
                <article
                  onClick={() => onSelectConfession(rand3)}
                  className="glass-card rounded-2xl p-6 relative flex flex-col justify-between cursor-pointer border border-white/5 min-h-[200px]"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4 select-none">
                      <span className="text-[#ddb7ff] border border-[#ddb7ff]/20 bg-[#ddb7ff]/5 px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wider uppercase">
                        {rand3.vibe}
                      </span>
                      <span className="text-[#928f9a]/60 text-xs font-black italic">#3</span>
                    </div>
                    <p className="font-confession text-sm text-[#d4e4fa] leading-relaxed mb-4 whitespace-pre-wrap select-text cursor-auto">
                      "{rand3.text}"
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[#c8c5d0] select-none text-xs">
                    <div className="flex gap-3">
                      <button
                        onClick={(e) => onLike(rand3.id, e)}
                        className="flex items-center gap-1 hover:text-red-400 cursor-pointer"
                      >
                        <Heart className="w-4 h-4" />
                        <span className="font-bold">{rand3.likes}</span>
                      </button>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        <span className="font-bold">{rand3.comments.length}</span>
                      </div>
                    </div>
                    <span className="text-[#928f9a] font-medium">Active debate</span>
                  </div>
                </article>
              )}
            </div>

            {/* #4 Item: Secret Obsession */}
            {rand4 && (
              <article
                onClick={() => onSelectConfession(rand4)}
                className="glass-card rounded-2xl p-6 md:p-8 relative flex flex-col justify-between cursor-pointer border border-white/5"
              >
                <div>
                  <div className="flex justify-between items-start mb-4 select-none">
                    <span className="text-[#62dcad] border border-[#62dcad]/25 bg-[#62dcad]/5 px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wider uppercase">
                      {rand4.vibe}
                    </span>
                    <span className="text-[#928f9a]/60 text-xs font-black italic">#4</span>
                  </div>
                  <p className="font-confession text-base md:text-lg text-[#d4e4fa] leading-relaxed mb-4 whitespace-pre-wrap select-text cursor-auto">
                    "{rand4.text}"
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[#c8c5d0] select-none text-xs">
                  <div className="flex gap-3">
                    <button
                      onClick={(e) => onLike(rand4.id, e)}
                      className="flex items-center gap-1 hover:text-red-400 cursor-pointer"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="font-bold">{rand4.likes}</span>
                    </button>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span className="font-bold">{rand4.comments.length}</span>
                    </div>
                  </div>
                  <span className="text-[#928f9a] font-medium">Highly discussed</span>
                </div>
              </article>
            )}

            {/* Aspect square grids row matching bottom row of screen 3 */}
            {remaining.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {remaining.map((itm, i) => (
                  <div
                    key={itm.id}
                    onClick={() => onSelectConfession(itm)}
                    className="glass-card p-5 rounded-xl flex flex-col justify-between aspect-square cursor-pointer border border-white/5"
                  >
                    <span className="text-[10px] font-extrabold text-[#928f9a] uppercase tracking-wider select-none">
                      #{i + 5} {itm.vibe}
                    </span>
                    <p className="font-confession text-xs text-[#c8c5d0]/90 leading-relaxed italic line-clamp-4 select-text">
                      "{itm.text}"
                    </p>
                    <div className="text-[10px] font-extrabold text-[#c4c1fb] select-none">
                      {itm.likes} Likes
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

        {/* Right Columns: Sidebar containing stats lists exactly as Screen 3 */}
        <aside className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Section 1: Weekly Stats with dynamic AI Mood Analysis */}
          <section className="glass-card rounded-2xl p-6 overflow-hidden relative border border-white/5">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#c4c1fb]/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <h3 className="font-sans text-lg font-extrabold text-[#c4c1fb] mb-5 flex items-center gap-2 select-none">
              <BarChart3 className="w-5 h-5 text-[#c4c1fb]" />
              Weekly Stats
            </h3>

            <div className="space-y-4 font-semibold text-sm">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-[#c8c5d0]">New Whispers</span>
                {/* Dynamically derived or fallback */}
                <span className="text-[#62dcad] font-extrabold font-sans">+{stats.newWhispersCount}</span>
              </div>
              
              <div className="flex justify-between items-start py-2 border-b border-white/5 flex-col gap-1.5">
                <div className="flex justify-between w-full items-center">
                  <span className="text-[#c8c5d0]">Global Mood</span>
                  <span className="text-[#ddb7ff] font-extrabold text-sm">{stats.globalMood}</span>
                </div>
                {/* Genuine AI Mood generated explanation */}
                <p className="text-[11px] leading-relaxed text-[#928f9a] font-normal italic">
                  "{stats.moodDescription}"
                </p>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-[#c8c5d0]">Anonymity Rate</span>
                <span className="text-[#d4e4fa] font-extrabold">100%</span>
              </div>
            </div>

            {/* Top Contributor Badge nested in Weekly Stats */}
            <div className="mt-6 p-4 bg-[#1c2b3c]/60 rounded-xl border border-white/5 select-none">
              <p className="text-[10px] text-[#928f9a] font-extrabold uppercase tracking-widest mb-3">
                Top Contributor Vibe
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#c4c1fb] to-[#ddb7ff] p-[2px] shrink-0">
                  <div className="w-full h-full bg-[#1c2b3c] rounded-full flex items-center justify-center">
                    <Fingerprint className="w-5 h-5 text-[#c4c1fb]" />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[#d4e4fa] font-black">{stats.topContributorName}</p>
                  <p className="text-[10px] text-[#928f9a] font-semibold">{stats.topContributorPosts} Trending Posts</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Top Categories styled nicely */}
          <section className="glass-card rounded-2xl p-6 border border-white/5 select-none">
            <h3 className="font-sans text-lg font-extrabold text-[#c4c1fb] mb-4 flex items-center gap-2">
              <FlameKindling className="w-5 h-5 text-[#ddb7ff]" />
              Top Tags
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {stats.categoryStats.map((cat: any) => (
                <span
                  key={cat.name}
                  className="bg-[#122131] hover:bg-[#c4c1fb]/15 text-xs text-[#d4e4fa] px-3.5 py-1.5 rounded-full border border-white/5 hover:border-white/20 transition-all font-semibold"
                >
                  {cat.name} ({cat.count})
                </span>
              ))}
            </div>
          </section>

          {/* Section 3: Safe Space Reminder dashed board as in screen 3 */}
          <section className="p-6 border border-dashed border-[#928f9a]/30 rounded-2xl select-none">
            <h4 className="text-[10px] font-extrabold text-[#928f9a] uppercase tracking-widest mb-2">
              Safe Space Reminder
            </h4>
            <p className="text-xs text-[#928f9a]/80 italic leading-relaxed font-semibold">
              "Whisper with kindness. No active names, targeted toxicity, or private codes. Protect your peace and ours."
            </p>
          </section>

        </aside>

      </div>
    </motion.div>
  );
}
