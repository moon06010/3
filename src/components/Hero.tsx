import { motion } from 'motion/react';
import { SectionTitle } from './UI';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-20 pb-10">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 right-10 text-9xl font-black text-yellow-500 rotate-12">樊猘</div>
        <div className="absolute bottom-20 left-10 text-9xl font-black text-white -rotate-6">快樂主義</div>
      </div>

      <div className="container mx-auto px-4 z-10 flex flex-col md:flex-row items-center gap-12">
        {/* Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 border-4 border-yellow-500 translate-x-4 translate-y-4" />
            <img 
              src="https://raw.githubusercontent.com/moon06010/A/refs/heads/main/2_3.png" 
              alt="Bun-Je" 
              className="relative w-full max-w-md grayscale contrast-125 hover:grayscale-0 transition-all duration-500 object-cover shadow-2xl"
            />
            <div className="absolute bottom-4 right-4 bg-yellow-500 text-black px-3 py-1 font-bold text-sm">
              TARGET ID: 58-812
            </div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2 text-left"
        >
          <h1 className="text-6xl md:text-8xl font-black text-white mb-2 font-serif tracking-tighter">
            번제 <span className="text-yellow-500 text-4xl md:text-6xl align-top">樊猘</span>
          </h1>
          
          <blockquote className="border-l-2 border-zinc-700 pl-6 italic text-zinc-300 text-lg md:text-xl leading-relaxed mb-6 mt-8">
            모든 게 너무 쉬웠다. 그러니까 이런 것들 말이다. 하지 말아야 하는 일을 하는 거.<br/>
            그런 건 언제나 해 보면 너무 쉬웠다. 그래서 했고, 뭔가 조금 달라지길 기대했지만, 모든 건 여전히 똑같았다.
            <footer className="text-sm text-zinc-500 mt-2 not-italic">─ 황경신, 《밤 열한 시》</footer>
          </blockquote>

          <div className="flex flex-wrap gap-2">
            {['느릿한 범', '능글맞은', '계산적인', '가부장적', '영포티?'].map((tag) => (
              <span key={tag} className="px-3 py-1 border border-zinc-700 rounded-full text-xs text-zinc-400 uppercase">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-yellow-500"
      >
        SCROLL TO ACCESS FILE
      </motion.div>
    </section>
  );
}
