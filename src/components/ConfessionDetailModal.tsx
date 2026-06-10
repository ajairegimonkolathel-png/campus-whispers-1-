import React, { useState } from "react";
import { motion } from "motion/react";
import { X, Heart, MessageSquare, Send, RefreshCw, EyeOff, UserSquare } from "lucide-react";
import { Confession } from "../types";
import { formatTimeAgo } from "./FeedView";

interface ConfessionDetailModalProps {
  confession: Confession;
  onClose: () => void;
  onLike: (id: string, e: React.MouseEvent) => void;
  onPostComment: (id: string, text: string) => Promise<boolean>;
}

export default function ConfessionDetailModal({
  confession,
  onClose,
  onLike,
  onPostComment,
}: ConfessionDetailModalProps) {
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSend = async () => {
    if (!commentText.trim()) return;
    setIsSubmitting(true);
    try {
      const ok = await onPostComment(confession.id, commentText);
      if (ok) {
        setCommentText("");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#010f1f]/85 backdrop-blur-md cursor-pointer"
      />

      {/* Modal core container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 10 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative w-full max-w-2xl bg-[#0d1c2d] border border-white/10 rounded-2xl overflow-hidden flex flex-col max-h-[85vh] shadow-[0_0_50px_rgba(196,191,251,0.2)]"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between p-5 border-b border-white/5 bg-[#122131]/60">
          <div className="flex items-center gap-3 select-none">
            <span className="vibe-chip text-[#62dcad] px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold">
              {confession.vibe}
            </span>
            <span className="text-[#928f9a] text-[10px] font-semibold">
              {formatTimeAgo(confession.createdAt)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#1c2b3c] hover:bg-red-950/20 text-[#c8c5d0] hover:text-red-400 duration-150 cursor-pointer outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content section */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Main Confession text */}
          <div className="space-y-4">
            <p className="font-confession text-lg md:text-xl text-[#d4e4fa] leading-relaxed whitespace-pre-wrap select-text selection:bg-[#c4c1fb]/30 cursor-auto">
              {confession.text}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[#c8c5d0] select-none text-xs">
              <button
                onClick={(e) => onLike(confession.id, e)}
                className="flex items-center gap-1.5 hover:text-red-400 group cursor-pointer font-bold"
              >
                <Heart className="w-4.5 h-4.5 group-hover:scale-125 duration-100 transition-transform" />
                <span>{confession.likes} Likes</span>
              </button>
              <div className="flex items-center gap-1.5 text-[#928f9a]">
                <EyeOff className="w-3.5 h-3.5" />
                <span className="font-mono">{confession.privateId}</span>
              </div>
            </div>
          </div>

          {/* Comment subsection display */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <h4 className="font-sans text-xs font-extrabold text-[#c4c1fb] tracking-wider uppercase select-none">
              REPLIES ({confession.comments.length})
            </h4>

            {confession.comments.length === 0 ? (
              <div className="text-center py-8 bg-[#122131]/30 rounded-xl border border-white/5">
                <p className="text-xs text-[#928f9a] font-medium leading-relaxed">
                  No replies yet. Speak your minds, completely anonymous!
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {confession.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-4 bg-[#122131]/40 border border-white/5 rounded-xl space-y-2 relative"
                  >
                    <div className="flex justify-between items-center select-none">
                      <div className="flex items-center gap-1.5">
                        <UserSquare className="w-3.5 h-3.5 text-[#ddb7ff]" />
                        <span className="font-sans text-[10px] font-bold text-[#ddb7ff] tracking-wider uppercase">
                          STUDENT {comment.privateId}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#928f9a] font-medium">
                        {comment.createdAt ? formatTimeAgo(comment.createdAt) : ""}
                      </span>
                    </div>
                    <p className="font-sans text-[13px] md:text-sm text-[#d4e4fa] leading-relaxed select-text cursor-auto">
                      {comment.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Reply Submission lower bar */}
        <div className="p-4 bg-[#122131]/70 border-t border-white/10 flex items-center gap-3 shrink-0">
          <input
            className="flex-1 bg-[#010f1f]/80 border border-white/5 focus:border-[#c4c1fb]/30 rounded-xl px-5 py-3 font-sans text-xs md:text-sm text-[#d4e4fa] outline-none placeholder:text-[#928f9a]/35"
            placeholder="Reply completely anonymously..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            disabled={isSubmitting}
          />
          <button
            onClick={handleSend}
            disabled={!commentText.trim() || isSubmitting}
            className={`p-3 rounded-xl transition-all active:scale-95 cursor-pointer ${
              !commentText.trim()
                ? "bg-[#1c2b3c] text-[#928f9a] cursor-not-allowed"
                : "bg-gradient-to-br from-[#c4c1fb] to-[#ddb7ff] text-[#2d2a5b]"
            }`}
          >
            {isSubmitting ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
