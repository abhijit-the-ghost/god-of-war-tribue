/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { ChevronDown, Shield, Sword, Flame, Skull, MapPin } from "lucide-react";

const timelineData = [
  {
    year: "The Beginning",
    title: "The Ghost of Sparta",
    description: "Kratos, a captain in the Spartan army, pledges his soul to Ares in exchange for victory. He becomes the Ghost of Sparta after being tricked into killing his own family.",
    icon: <Sword className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1590959651373-a3db0f38a961?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "Godhood",
    title: "Ascension to Olympus",
    description: "After defeating Ares, Kratos takes his place as the new God of War. However, the gods' betrayal leads him on a path of vengeance against Olympus itself.",
    icon: <Flame className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "The Fall",
    title: "Destruction of Olympus",
    description: "Kratos systematically destroys the Greek pantheon, culminating in the death of Zeus. He releases Hope to humanity and leaves Greece in ruins.",
    icon: <Skull className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "A New Life",
    title: "The Wildwoods",
    description: "Years later, Kratos has moved to the realm of Midgard. He has a son, Atreus, and seeks a quiet life, but the Norse gods have other plans.",
    icon: <Shield className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1520262454473-a1a82276a574?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "Ragnarök",
    title: "The Fate of the Realms",
    description: "Kratos and Atreus navigate the prophecy of Ragnarök, facing Odin and Thor while defining their own destiny as father and son.",
    icon: <MapPin className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
  }
];

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);

  const [activeTimeline, setActiveTimeline] = useState(0);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-gow-dark selection:bg-gow-red selection:text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat grayscale-[0.5] brightness-[0.3] hero-bg" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gow-dark/50 to-gow-dark" />
        </motion.div>

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-gow-gold text-xl md:text-2xl font-serif tracking-[0.5em] mb-4 opacity-80">
              THE GHOST OF SPARTA
            </h2>
            <h1 className="text-6xl md:text-9xl font-display text-white text-glow leading-none mb-8">
              GOD OF WAR
            </h1>
            <div className="flex items-center justify-center gap-4 text-gow-red">
              <div className="h-[1px] w-12 md:w-24 bg-current" />
              <span className="text-sm md:text-base font-serif tracking-widest uppercase">A Tribute to Kratos</span>
              <div className="h-[1px] w-12 md:w-24 bg-current" />
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gow-gold/50"
        >
          <ChevronDown size={48} />
        </motion.div>
      </section>

      {/* Lore Section */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl mb-8 text-gow-gold">The Burden of a God</h2>
            <p className="text-lg text-gray-400 leading-relaxed mb-6">
              Kratos is a character defined by his rage, his loss, and his eventual redemption. From the blood-soaked battlefields of Greece to the frozen peaks of Midgard, his journey is one of the most epic tales in gaming history.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              Once a pawn of the gods, he became their executioner. Now, he strives to be a father, teaching his son that being a god is not a privilege, but a responsibility.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-2xl overflow-hidden border border-gow-stone shadow-2xl animate-float"
          >
            <div className="w-full h-full bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700 axe-bg" />
            <div className="absolute inset-0 bg-gradient-to-t from-gow-dark/80 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Parallax Image Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <motion.div
          initial={{ y: -100 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div className="w-full h-[120%] bg-cover bg-center grayscale brightness-[0.4] vengeance-bg" />
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-4xl md:text-7xl font-display text-white/20 tracking-[0.2em]">VENGEANCE</h2>
        </div>
      </div>

      {/* Interactive Timeline */}
      <section className="py-24 bg-gow-stone/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-gow-gold text-4xl mb-4">The Journey Through Time</h2>
            <p className="text-gray-500">Click the milestones to explore Kratos' legacy</p>
          </div>

          <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-start">
            {/* Timeline Sidebar */}
            <div className="relative pl-8 border-l-2 border-gow-red/30 space-y-12">
              {timelineData.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTimeline(index)}
                  className={`relative w-full text-left transition-all duration-300 group ${
                    activeTimeline === index ? "opacity-100" : "opacity-40 hover:opacity-70"
                  }`}
                >
                  <div className={`absolute -left-[41px] top-0 w-4 h-4 rounded-full border-2 border-gow-red transition-all duration-300 ${
                    activeTimeline === index ? "bg-gow-red scale-125 shadow-[0_0_10px_rgba(139,0,0,0.8)]" : "bg-gow-dark"
                  }`} />
                  <span className="text-gow-gold font-serif text-sm block mb-1">{item.year}</span>
                  <h3 className="text-xl font-bold group-hover:text-gow-red transition-colors">{item.title}</h3>
                </button>
              ))}
            </div>

            {/* Timeline Content */}
            <motion.div
              key={activeTimeline}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gow-stone/40 p-8 md:p-12 rounded-3xl border border-white/5 backdrop-blur-sm"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="w-12 h-12 bg-gow-red/20 rounded-xl flex items-center justify-center text-gow-red mb-6">
                    {timelineData[activeTimeline].icon}
                  </div>
                  <h3 className="text-3xl mb-4 text-white">{timelineData[activeTimeline].title}</h3>
                  <p className="text-gray-400 leading-relaxed text-lg">
                    {timelineData[activeTimeline].description}
                  </p>
                </div>
                <div className="aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10">
                  <img 
                    src={timelineData[activeTimeline].image} 
                    alt={timelineData[activeTimeline].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 px-4 text-center bg-gow-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-gow-red)_0%,_transparent_70%)]" />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <blockquote className="text-3xl md:text-5xl font-serif italic text-white leading-tight mb-8">
            "The cycle ends here. We must be better than this."
          </blockquote>
          <cite className="text-gow-gold uppercase tracking-[0.3em] font-bold not-italic">— Kratos</cite>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-gray-600">
        <p className="text-sm uppercase tracking-widest">
          Created for the Pantheon of Gaming &copy; 2026
        </p>
      </footer>
    </div>
  );
}
