interface FooterProps {
  onOpenGuidelines?: () => void;
  onOpenSafety?: () => void;
}

export default function Footer({ onOpenGuidelines, onOpenSafety }: FooterProps) {
  return (
    <footer className="w-full py-10 bg-[#010f1f] border-t border-white/5 mb-16 md:mb-0">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 gap-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-sans text-xl font-extrabold text-[#c4c1fb] tracking-tighter">
            Campus Whispers
          </span>
          <p className="font-sans text-xs text-[#928f9a]">
            © 2026 Campus Whispers. Speak your truth safely. Fully Anonymous & AI Moderated.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-xs text-[#928f9a]">
          <button
            onClick={onOpenGuidelines}
            className="hover:text-[#c4c1fb] transition-colors cursor-pointer outline-none"
          >
            Community Guidelines
          </button>
          <button
            onClick={onOpenSafety}
            className="hover:text-[#c4c1fb] transition-colors cursor-pointer outline-none"
          >
            Safety Resources
          </button>
          <a
            href="#"
            className="hover:text-[#c4c1fb] transition-colors cursor-pointer"
            onClick={(e) => e.preventDefault()}
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-[#c4c1fb] transition-colors cursor-pointer"
            onClick={(e) => e.preventDefault()}
          >
            Contact Support
          </a>
        </div>
      </div>
    </footer>
  );
}
