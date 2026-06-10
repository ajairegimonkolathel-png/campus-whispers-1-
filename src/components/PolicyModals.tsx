import { motion } from "motion/react";
import { X, Shield, ShieldCheck, HeartPulse, HelpCircle, MessagesSquare, Sparkles } from "lucide-react";

interface PolicyModalProps {
  type: "guidelines" | "safety";
  onClose: () => void;
}

export default function PolicyModal({ type, onClose }: PolicyModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#010f1f]/85 backdrop-blur-md cursor-pointer"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="relative w-full max-w-lg bg-[#0d1c2d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-6 md:p-8 space-y-6 max-h-[85vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            {type === "guidelines" ? (
              <>
                <Shield className="text-[#62dcad] w-5 h-5" />
                <h3 className="font-sans text-lg font-extrabold text-[#c4c1fb]">Community Guidelines</h3>
              </>
            ) : (
              <>
                <HeartPulse className="text-red-400 w-5 h-5" />
                <h3 className="font-sans text-lg font-extrabold text-[#c4c1fb]">Safety Resources</h3>
              </>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-[#122131] hover:bg-[#1c2b3c] text-[#c8c5d0] hover:text-[#c4c1fb] cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {type === "guidelines" ? (
          <div className="space-y-4 text-xs md:text-sm text-[#c8c5d0] leading-relaxed">
            <p>
              To maintain Campus Whispers as a vibrant and eye-safe sanctuary for late-night musings and light-hearted college gossip, all students must respect these key principles:
            </p>
            
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <span className="text-[#62dcad] font-bold">1.</span>
                <p>
                  <strong className="text-[#d4e4fa]">Absolute Anonymity:</strong> Never post names, phone numbers, addresses, social handle IDs, or other personal doxxing elements. Keep secrets focused on experiences, not target campaigns.
                </p>
              </div>

              <div className="flex gap-3">
                <span className="text-[#62dcad] font-bold">2.</span>
                <p>
                  <strong className="text-[#d4e4fa]">Zero Toxicity:</strong> Avoid bullying, targeted slurs, or real-world threats of violence. Light venting and silly roommate complaints are awesome, but malicious harassment gets auto-flagged.
                </p>
              </div>

              <div className="flex gap-3">
                <span className="text-[#62dcad] font-bold">3.</span>
                <p>
                  <strong className="text-[#d4e4fa]">No Solicitation:</strong> Do not use confessions to spam, advertise, sell services, or conduct illegal campus trades.
                </p>
              </div>

              <div className="flex gap-3">
                <span className="text-[#62dcad] font-bold">4.</span>
                <p>
                  <strong className="text-[#d4e4fa]">Safety Flags:</strong> All posts run through an automated AI safety boundary model. Flagged posts won't list publicly on standard feeds to protect communal wellness.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-lg bg-gradient-to-br from-[#c4c1fb] to-[#ddb7ff] text-[#2d2a5b] font-bold text-xs hover:opacity-90 transition-all cursor-pointer text-center"
              >
                I Understand & Agree
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-xs md:text-sm text-[#c8c5d0] leading-relaxed">
            <p>
              College can feel isolating and stressful. If you or a friend is passing through a rough night, please know that you do not have to carry it alone. Check out these student support lines:
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="p-4 bg-[#122131] rounded-xl border border-white/5 space-y-1">
                <h4 className="text-xs font-bold text-[#d4e4fa]">Campus Student Counselor Center</h4>
                <p className="text-[11px] text-[#928f9a]">Available for walk-ins or scheduled consultations 9 AM - 8 PM daily.</p>
                <p className="text-xs text-[#62dcad] font-bold mt-1">📞 Main Campus: ext. 4900</p>
              </div>

              <div className="p-4 bg-[#122131] rounded-xl border border-white/5 space-y-1">
                <h4 className="text-xs font-bold text-[#d4e4fa]">National Crisis Lifeline</h4>
                <p className="text-[11px] text-[#928f9a]">Free, confidential support for emotional crisis, suicide thoughts, or severe anxiety.</p>
                <p className="text-xs text-[#ddb7ff] font-bold mt-1">📞 Call or Text: 988 (Available 24/7)</p>
              </div>

              <div className="p-4 bg-[#122131] rounded-xl border border-white/5 space-y-1">
                <h4 className="text-xs font-bold text-[#d4e4fa]">Crisis Text Line</h4>
                <p className="text-[11px] text-[#928f9a]">Connect anonymously with a real crisis counselor via text message.</p>
                <p className="text-xs text-red-300 font-bold mt-1">📱 Text 'HOME' to 741741</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-lg border border-red-500/30 text-red-300 font-bold text-xs hover:bg-red-500/10 transition-all cursor-pointer text-center"
              >
                Close Safety Guide
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
