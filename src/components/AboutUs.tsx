import { motion } from 'framer-motion';

interface Props {
  onBack: () => void;
}

const states = [
  'Perlis', 'Kedah', 'Penang', 'Perak', 'Selangor', 'Negeri Sembilan',
  'Melaka', 'Johor', 'Pahang', 'Terengganu', 'Kelantan',
  'Kuala Lumpur', 'Putrajaya', 'Labuan',
  'Sabah', 'Sarawak',
];

export default function AboutUs({ onBack }: Props) {
  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-[#05050d] text-white">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-transparent to-red-900/10" />
        <div className="absolute inset-0"
          style={{ boxShadow: 'inset 0 0 300px rgba(0,0,0,0.6)' }} />
      </div>

      {/* Top stripe */}
      <div className="sticky top-0 z-30">
        <div className="flex h-1">
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className="flex-1" style={{
              background: i % 2 === 0 ? 'rgba(220,38,38,0.8)' : 'rgba(255,255,255,0.8)'
            }} />
          ))}
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
        <div className="flex items-center px-6 py-4 backdrop-blur-md"
          style={{ background: 'rgba(5,5,13,0.85)' }}>
          <motion.button
            onClick={onBack}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-amber-400/70 hover:text-amber-400 transition-colors text-sm tracking-wider"
          >
            ← Back
          </motion.button>
          <span className="ml-4 text-white/20 text-xs tracking-widest uppercase">About Us</span>
        </div>
      </div>

      {/* Page content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8"
            style={{ background: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.25)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-400/80 text-xs tracking-[0.35em] uppercase font-light">
              Our Mission
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif",
              background: 'linear-gradient(135deg, #fde68a, #f59e0b, #d97706)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            About Malaysia Food Culture
          </h1>

          <div className="flex items-center justify-center gap-3 my-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-amber-400/60" />
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rotate-45 bg-amber-400/60" />
              <div className="w-2.5 h-2.5 rotate-45 bg-amber-400/80" />
              <div className="w-1.5 h-1.5 rotate-45 bg-amber-400/60" />
            </div>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-amber-400/60" />
          </div>
        </motion.div>

        {/* Mission statement */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-12 p-8 rounded-2xl"
          style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
          <p className="text-xl md:text-2xl font-light leading-relaxed text-white/80 text-center"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>
            "A platform dedicated to preserving and sharing Malaysia's diverse food culture
            across all 16 states — from the tip of Perlis to the rainforests of Sabah and Sarawak."
          </p>
        </motion.section>

        {/* What we do */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-amber-400"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            What We Do
          </h2>
          <div className="space-y-4 text-white/65 leading-relaxed">
            <p>
              Malaysia is home to one of the world's most celebrated culinary traditions — a
              rich tapestry woven from Malay, Chinese, Indian, Orang Asli, Kadazan, Iban, and
              countless other cultural threads. Each of Malaysia's 16 states carries its own
              distinct flavours, recipes, and food stories passed down through generations.
            </p>
            <p>
              Our platform serves as a living archive and interactive guide, allowing anyone —
              local or visitor — to explore the iconic dishes that define each state, understand
              the history and cultural significance behind every recipe, and discover where to
              taste authentic versions of these beloved foods.
            </p>
            <p>
              From Penang's smoky char kway teow to Kelantan's vibrant nasi kerabu, from
              Sarawak's comforting laksa to Negeri Sembilan's fiery rendang — every dish has
              a story, and we are here to tell it.
            </p>
          </div>
        </motion.section>

        {/* 16 States grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-amber-400"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            All 16 States & Federal Territories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {states.map((state, i) => (
              <motion.div
                key={state}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55 + i * 0.04, duration: 0.4 }}
                className="px-3 py-2.5 rounded-lg text-center text-sm text-white/60"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {state}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Our values */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-amber-400"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Values
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: '🏮', title: 'Cultural Preservation', desc: 'Documenting recipes, traditions, and food heritage before they are lost to time.' },
              { icon: '🤝', title: 'Inclusivity', desc: 'Celebrating every culture — Malay, Chinese, Indian, Dayak, Kadazan and more — with equal pride.' },
              { icon: '🌏', title: 'Global Sharing', desc: "Making Malaysia's food stories accessible to the world in multiple languages." },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="p-5 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="text-white/90 font-semibold mb-2 text-sm tracking-wide uppercase">{title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-center pt-8 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <p className="text-white/25 text-xs tracking-widest">
            MALAYSIA TRULY ASIA • 真正的亚洲 • MALAYSIA BENAR-BENAR ASIA
          </p>
        </motion.div>
      </div>
    </div>
  );
}
