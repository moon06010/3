import { useState, ReactNode } from 'react';
import { motion } from 'motion/react';

interface SpoilerProps {
  text: string;
  hiddenText: string;
}

export function Spoiler({ text, hiddenText }: SpoilerProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <span className="inline-flex items-baseline gap-1 align-bottom">
      <span>{text}</span>
      <span 
        onClick={() => setIsRevealed(!isRevealed)}
        className={`
          cursor-pointer px-1 rounded transition-all duration-300 inline-block
          ${isRevealed ? 'bg-transparent text-yellow-400' : 'bg-zinc-800 text-zinc-500 hover:bg-zinc-700'}
        `}
      >
        {isRevealed ? hiddenText : '(Click to reveal)'}
      </span>
    </span>
  );
}

export function RedactedBlock({ children }: { children?: ReactNode }) {
  return (
    <div className="relative w-full p-8 border-2 border-red-900/50 bg-red-950/10 rounded-lg overflow-hidden group min-h-[150px]">
      <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/80 backdrop-blur-sm transition-opacity duration-500">
        <div className="bg-red-900 text-black font-bold px-4 py-1 transform -rotate-12 text-xl border-2 border-black shadow-lg">
          TOP SECRET / ACCESS DENIED
        </div>
      </div>
      <div className="select-none opacity-20 pointer-events-none filter blur-sm" aria-hidden="true">
        {children || (
          <>
            <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </>
        )}
      </div>
      <div className="absolute inset-0 bg-black/20 repeating-linear-gradient-45deg from-transparent to-black/10 z-10" />
    </div>
  );
}

export function SectionTitle({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return (
    <div className="mb-8 border-l-4 border-yellow-500 pl-4">
      <h2 className="text-3xl md:text-4xl font-serif font-black text-white uppercase tracking-tighter">
        {children}
      </h2>
      {subtitle && (
        <p className="text-yellow-500 font-mono text-sm mt-1 uppercase tracking-widest">
          {subtitle}
        </p>
      )}
    </div>
  );
}
