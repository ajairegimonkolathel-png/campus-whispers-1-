import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Send, Lock, Zap, RefreshCw, AlertTriangle, EyeOff, ShieldCheck } from "lucide-react";
import { Confession } from "../types";

interface ConfessViewProps {
  key?: string;
  onSubmit: (text: string, vibe: string) => Promise<{ success: boolean; confession?: Confession; moderated?: boolean; reason?: string }>;
  onNavigateToFeed: () => void;
}

export default function ConfessView({ onSubmit, onNavigateToFeed }: ConfessViewProps) {
  const [text, setText] = useState("");
  const [selectedVibe, setSelectedVibe] = useState("Crushes");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // State for moderation returns
  const [modNotice, setModNotice] = useState<{ flagged: boolean; reason: string } | null>(null);
  const [successDraft, setSuccessDraft] = useState<Confession | null>(null);

  const vibesList = [
    { name: "Crushes", style: "border-[#62dcad]/20 bg-[#62dcad]/5 text-[#62dcad] hover:bg-[#62dcad]/10" },
    { name: "Academic", style: "border-[#c4c1fb]/20 bg-[#c4c1fb]/5 text-[#c4c1fb] hover:bg-[#c4c1fb]/10" },
    { name: "Nightlife", style: "border-[#ddb7ff]/20 bg-[#ddb7ff]/5 text-[#ddb7ff] hover:bg-[#ddb7ff]/10" },
    { name: "Random", style: "border-white/10 bg-white/5 text-[#c8c5d0] hover:bg-white/10" }
  ];

  // Helper mapping vibe singulars to categories used in the DB
  const mapVibeToCategory = (v: string): string => {
    switch (v) {
      case "Crushes": return "Crush";
      case "Academic": return "Academic Stress";
      case "Nightlife": return "Late Night";
      default: return "Random";
    }
  };

  const handlePost = async () => {
    if (!text.trim()) return;
    setIsSubmitting(true);
    setModNotice(null);
    setSuccessDraft(null);

    try {
      const dbCategory = mapVibeToCategory(selectedVibe);
      const res = await onSubmit(text, dbCategory);
      
      if (res.success && res.confession) {
        if (res.moderated) {
          // Flagged by AI
          setModNotice({
            flagged: true,
            reason: res.reason || "Content triggered safety filter rules on server."
          });
          // Show simulated warning notice but keep draft
          setText("");
        } else {
          // Clean post success
          setSuccessDraft(res.confession);
          setText("");
          // Redirect after a elegant delay
          setTimeout(() => {
            onNavigateToFeed();
          }, 2000);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-3xl mx-auto px-4 md:px-6 py-8 flex flex-col gap-8 min-h-screen"
    >
      {/* Incognito Indicator Badge exactly matching screen 2 */}
      <div className="flex items-center gap-2 self-center bg-[#62dcad]/10 border border-[#62dcad]/20 px-5 py-2.5 rounded-full select-none shadow-[0_0_15px_rgba(98,220,173,0.05)]">
        <ShieldCheck className="text-[#62dcad] w-4.5 h-4.5 animate-pulse" />
        <span className="font-sans text-[11px] font-extrabold text-[#62dcad] tracking-widest uppercase">
          INCORPORATING ANONYMITY
        </span>
      </div>

      {/* Main Submission Card */}
      <div className="glass-card rounded-2xl p-6 md:p-10 shadow-2xl relative overflow-hidden border border-white/10">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-[#c4c1fb]/5 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex items-center justify-between select-none">
            <h2 className="font-sans text-2xl font-extrabold text-[#c4c1fb] tracking-tight">Confess</h2>
            <div className="flex items-center gap-1.5 text-[#928f9a]">
              <EyeOff className="w-4 h-4" />
              <span className="font-sans text-[10px] font-extrabold uppercase tracking-wider">
                Private ID: #829x
              </span>
            </div>
          </div>

          {/* User Text area input */}
          <div className="relative">
            <textarea
              className="w-full bg-[#010f1f]/60 border border-white/5 focus:border-[#c4c1fb]/30 rounded-xl p-5 font-confession text-[#d4e4fa] focus:ring-2 focus:ring-[#c4c1fb]/10 min-h-[260px] resize-none placeholder:text-[#928f9a]/35 transition-all text-base outline-none leading-relaxed"
              placeholder="Speak your truth..."
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                // Clear notices on edit
                if (modNotice) setModNotice(null);
                if (successDraft) setSuccessDraft(null);
              }}
              disabled={isSubmitting}
            />
            <div className="absolute bottom-4 right-5 text-[#928f9a]/30 font-sans text-[10px] font-bold uppercase tracking-widest select-none">
              Keep it real.
            </div>
          </div>

          {/* Vibe Category Picker */}
          <div className="flex flex-col gap-2 select-none">
            <span className="font-sans text-[10px] font-extrabold text-[#928f9a] tracking-wider uppercase opacity-60">
              SELECT A VIBE
            </span>
            <div className="flex flex-wrap gap-2">
              {vibesList.map((vb) => (
                <button
                  key={vb.name}
                  onClick={() => setSelectedVibe(vb.name)}
                  className={`px-4 py-2.5 rounded-full border text-xs font-semibold hover:scale-103 duration-150 active:scale-95 transition-all shadow-sm cursor-pointer ${
                    selectedVibe === vb.name
                      ? "border-[#c4c1fb] bg-[#1e1b4b] text-[#c4c1fb]"
                      : vb.style
                  }`}
                >
                  {vb.name}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic feedback messages: Safe submission success vs AI moderated flags */}
          <AnimatePresence mode="wait">
            {modNotice && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-5 bg-red-950/30 border border-red-500/30 rounded-xl flex items-start gap-3 text-[#ffdad6] text-xs leading-relaxed"
              >
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold mb-1 text-red-300">
                    AI Content Shield Mod Alert
                  </strong>
                  Your whisper contains words or structural sentiments that were flagged by our AI Moderator:
                  <span className="block mt-1 font-mono italic text-red-200">
                    "{modNotice.reason}"
                  </span>
                  Feel free to rewrite it. As we value community wellness, flagged entries are restricted from public feed listings.
                </div>
              </motion.div>
            )}

            {successDraft && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-5 bg-[#00281b] border border-[#62dcad]/30 rounded-xl flex items-start gap-3 text-[#62dcad] text-xs leading-relaxed"
              >
                <RefreshCw className="w-5 h-5 animate-spin shrink-0 mt-0.5 text-[#62dcad]" />
                <div>
                  <strong className="block font-bold mb-1">Whisper Posted Safely!</strong>
                  Your entry is safe! Cryptographic ID successfully broadcasted to the feed database. Transfering you to Feed...
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Safety disclaimer banner */}
          <div className="flex items-start gap-3 p-4 bg-[#0d1c2d] rounded-xl border border-white/5 select-none text-xs text-[#c8c5d0]/70 leading-relaxed font-semibold">
            <ShieldAlert className="text-red-400 w-5 h-5 mt-0.5 shrink-0" />
            <p>
              Campus Whispers is a safe space. Content containing hate speech, harassment, severe slurs, doxxing or real-world threats will be automatically flagged and hidden. Speak your truth, but respect the collegiate community.
            </p>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={handlePost}
            disabled={isSubmitting || !text.trim()}
            className={`w-full py-4 rounded-xl font-bold font-sans text-sm shadow-[0_0_20px_rgba(196,191,251,0.15)] hover:shadow-[0_0_30px_rgba(196,191,251,0.3)] duration-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer ${
              !text.trim()
                ? "bg-[#1c2b3c] text-[#928f9a] cursor-not-allowed border border-white/5 shadow-none"
                : "bg-gradient-to-r from-[#c4c1fb] to-[#ddb7ff] text-[#2d2a5b]"
            }`}
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Moderating anonymously...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Post Anonymously
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid of secondary info cards in footer design */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-6 rounded-xl flex items-center gap-4 border border-white/5 hover:transform-none">
          <div className="w-12 h-12 rounded-full bg-[#62dcad]/10 flex items-center justify-center shrink-0">
            <Lock className="text-[#62dcad] w-5 h-5" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-sm text-[#d4e4fa]">End-to-End Privacy</h4>
            <p className="text-[10px] text-[#928f9a] font-bold uppercase tracking-widest mt-0.5">
              IDENTITY PROTECTED
            </p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl flex items-center gap-4 border border-white/5 hover:transform-none">
          <div className="w-12 h-12 rounded-full bg-[#c4c1fb]/10 flex items-center justify-center shrink-0">
            <Zap className="text-[#c4c1fb] w-5 h-5" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-sm text-[#d4e4fa]">Instant Feed</h4>
            <p className="text-[10px] text-[#928f9a] font-bold uppercase tracking-widest mt-0.5">
              POST GOES LIVE NOW
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
