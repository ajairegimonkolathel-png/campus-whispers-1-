import React from "react";
import { motion } from "motion/react";
import { Lock, EyeOff, Users, Shield, ArrowRight, Heart, MessageSquare } from "lucide-react";
import { Confession } from "../types";

interface WelcomeViewProps {
  key?: string;
  onViewFeed: () => void;
  onPostWhisper: () => void;
  trendingWhispers: Confession[];
  onLike: (id: string, e: React.MouseEvent) => void;
  onSelectConfession: (c: Confession) => void;
}

export default function WelcomeView({
  onViewFeed,
  onPostWhisper,
  trendingWhispers,
  onLike,
  onSelectConfession,
}: WelcomeViewProps) {
  // Take top 3 confessions as a preview
  const previewWhispers = trendingWhispers.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-7xl mx-auto px-6 py-12"
    >
      {/* Hero Section */}
      <section className="relative w-full text-center py-16 md:py-24 overflow-hidden rounded-3xl mb-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#c4c1fb]/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-[#62dcad]/5 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#62dcad]/25 bg-[#62dcad]/10 text-[#62dcad] font-sans text-xs font-semibold uppercase tracking-wider mb-2"
          >
            <Lock className="w-3.5 h-3.5" />
            100% Anonymous
          </motion.div>

          <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#d4e4fa] leading-[1.1] tracking-tighter">
            The Walls Have Ears. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#c4c1fb] via-[#ddb7ff] to-[#62dcad]">
              And Now, They Have a Feed.
            </span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#c8c5d0] max-w-2xl mx-auto leading-relaxed font-medium">
            Share your deepest college secrets, midnight epiphanies, and campus crushes without revealing your identity. A safe space for the unspoken moments of student life.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 shrink-0">
            <button
              onClick={onViewFeed}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-br from-[#c4c1fb] to-[#ddb7ff] text-[#2d2a5b] font-bold text-sm rounded-xl duration-200 shadow-[0_0_20px_rgba(196,191,251,0.2)] hover:shadow-[0_0_30px_rgba(196,191,251,0.4)] active:scale-95 transition-all text-center cursor-pointer"
            >
              View Feed
            </button>
            <button
              onClick={onPostWhisper}
              className="w-full sm:w-auto px-8 py-4 border border-[#62dcad]/60 text-[#62dcad] font-bold text-sm rounded-xl hover:bg-[#62dcad]/10 duration-200 active:scale-95 transition-all text-center cursor-pointer"
            >
              Post a Whisper
            </button>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-card inner-glow p-8 rounded-2xl group hover:border-[#c4c1fb]/30 duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#1e1b4b]/50 border border-[#c4c1fb]/20 flex items-center justify-center mb-6 text-[#c4c1fb] group-hover:scale-110 transition-transform">
            <EyeOff className="w-6 h-6" />
          </div>
          <h3 className="font-sans text-xl font-bold text-[#d4e4fa] mb-3">Total Anonymity</h3>
          <p className="font-sans text-sm text-[#c8c5d0]/80 leading-relaxed font-medium">
            No names, no profiles, no tracking. Your voice is yours, but your identity stays hidden behind our cryptographic cloak.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="glass-card inner-glow p-8 rounded-2xl group hover:border-[#ddb7ff]/30 duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#2c0051]/50 border border-[#ddb7ff]/20 flex items-center justify-center mb-6 text-[#ddb7ff] group-hover:scale-110 transition-transform">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="font-sans text-xl font-bold text-[#d4e4fa] mb-3">Shared Connection</h3>
          <p className="font-sans text-sm text-[#c8c5d0]/80 leading-relaxed font-medium">
            Connect with fellow students through shared experiences. From late-night study struggles to cafeteria catastrophes, you aren't alone.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="glass-card inner-glow p-8 rounded-2xl group hover:border-[#62dcad]/30 duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#00281b]/50 border border-[#62dcad]/20 flex items-center justify-center mb-6 text-[#62dcad] group-hover:scale-110 transition-transform">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="font-sans text-xl font-bold text-[#d4e4fa] mb-3">Safety First</h3>
          <p className="font-sans text-sm text-[#c8c5d0]/80 leading-relaxed font-medium">
            AI-powered moderation and a strict student-led code of conduct ensure the whispers stay fun and constructive, not harmful or personal.
          </p>
        </motion.div>
      </section>

      {/* Preview Feed Grid */}
      <section className="py-12 border-t border-white/5">
        <div className="flex justify-between items-end mb-10 gap-4 flex-wrap">
          <div className="space-y-1">
            <h2 className="font-sans text-2xl md:text-3xl font-extrabold text-[#d4e4fa]">
              Trending Whispers
            </h2>
            <p className="font-sans text-sm text-[#928f9a] font-medium">
              What's the word on campus tonight? Check out latest trending notes.
            </p>
          </div>
          <button
            onClick={onViewFeed}
            className="flex items-center gap-2 text-[#c4c1fb] font-[#c4c1fb] font-semibold text-xs py-1.5 hover:underline transition-all group"
          >
            Explore all secrets <ArrowRight className="w-4 h-4 group-hover:translate-x-1 duration-150 transition-all" />
          </button>
        </div>

        {/* 3 cards with type details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewWhispers.map((item) => (
            <motion.div
              layoutId={`card-${item.id}`}
              key={item.id}
              onClick={() => onSelectConfession(item)}
              className="glass-card inner-glow rounded-2xl p-6 flex flex-col justify-between cursor-pointer min-h-[220px]"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="vibe-chip text-[#62dcad] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {item.vibe}
                  </span>
                  <span className="text-[#928f9a] text-[10px] font-medium">
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="font-confession text-base text-[#d4e4fa] leading-relaxed select-text cursor-auto">
                  {item.text}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/5 text-[#c8c5d0]">
                <button
                  onClick={(e) => onLike(item.id, e)}
                  className="flex items-center gap-1.5 hover:text-red-400 duration-150 text-xs font-semibold cursor-pointer"
                >
                  <Heart className="w-4 h-4" />
                  <span>{item.likes}</span>
                </button>
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <MessageSquare className="w-4 h-4" />
                  <span>{item.comments.length}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Decorative vertical badge overlay exactly as in HTML! */}
      <div className="fixed top-1/2 left-4 -translate-y-1/2 -rotate-90 pointer-events-none opacity-[0.02] hidden lg:block select-none font-sans text-[110px] text-[#c4c1fb] font-extrabold tracking-widest origin-left">
        NOCTURNAL PULSE
      </div>
    </motion.div>
  );
}
