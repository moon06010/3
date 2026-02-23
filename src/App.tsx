/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import Profile from './components/Profile';
import Personality from './components/Personality';
import History from './components/History';
import NPC from './components/NPC';
import Secrets from './components/Secrets';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-yellow-500 selection:text-black">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-yellow-500 origin-left z-50"
        style={{ scaleX }}
      />

      <main>
        <Hero />
        <Profile />
        <Personality />
        <History />
        <NPC />
        <Secrets />
      </main>

      <footer className="py-10 text-center text-zinc-600 text-xs font-mono border-t border-zinc-900">
        <p className="text-lg font-bold">END OF FILE</p>
      </footer>
    </div>
  );
}
