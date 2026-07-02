import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Interests() {
  const [hoveredBlock, setHoveredBlock] = useState<'none' | 'music' | 'photography'>('none');

  return (
    <section
      className="py-section-gap px-safe-margin bg-surface-container-low overflow-hidden relative"
      id="interests"
    >
      {/* Background Watermark */}
      <div className="absolute -top-10 left-safe-margin pointer-events-none select-none">
        <span className="text-[14vw] font-display font-extrabold text-steel/[0.08] leading-none block">
          Interests
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-secondary-accent mb-2 block">
            Life &amp; Philosophy
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink font-bold tracking-tight">
            Interests
          </h2>
        </motion.div>

        {/* Morphing Flex Container */}
        <div className="h-[600px] flex flex-col md:flex-row gap-6 w-full interest-container">
          
          {/* Music Block */}
          <div
            onMouseEnter={() => setHoveredBlock('music')}
            onMouseLeave={() => setHoveredBlock('none')}
            className={`relative overflow-hidden rounded-[2.5rem] cursor-pointer h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-end ${
              hoveredBlock === 'music'
                ? 'flex-[3] md:flex-[2.5]'
                : hoveredBlock === 'photography'
                ? 'flex-[1] md:flex-[0.5] opacity-20 grayscale scale-[0.98]'
                : 'flex-1'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img
                alt="Music background"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBNOwfiEFgVcXAAFe1waq1IfjmMERXWm5BaUaeQPz_2JjI9gjImu7H5BOwak8uza8k3qlwRw8yk23dGXdyswE9CHNLeTTnIoXHTfOICxBeQJs_2SYq_l9aU2ieLHE8DG9xt5IsqL1jns3qzhvg3M3b5xFOPQJRKfuU2ry6flObq3e6OYrBZhAPw4VnmLCAI-SXTTEvyuCKvdsm1T_lf8oNUGe2x9BU_BgVrLBKggHceAGNYrLso-kNGw"
              />
            </div>
            
            {/* Color Overlay */}
            <div className={`absolute inset-0 z-10 transition-colors duration-500 ${
              hoveredBlock === 'music' ? 'bg-black/60' : 'bg-black/40'
            }`}></div>

            {/* Content */}
            <div className="relative z-20 p-10 md:p-12 w-full text-white">
              <h3 className="font-display text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Music
              </h3>

              {/* Reveal details on hover */}
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  hoveredBlock === 'music'
                    ? 'opacity-100 max-h-[300px] translate-y-0'
                    : 'opacity-0 max-h-0 translate-y-8'
                }`}
              >
                <p className="font-body text-base md:text-lg text-white/80 mb-8 max-w-md">
                  Exploring rhythmic structures and ambient soundscapes. Digging into records that define atmospheres.
                </p>
                <div className="space-y-4 max-w-sm">
                  <div className="whisper-border bg-white/10 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 hover:bg-white/20 transition-colors">
                    <span className="material-symbols-outlined text-white">album</span>
                    <span className="font-body text-sm font-medium">Radiohead — OK Computer</span>
                  </div>
                  <div className="whisper-border bg-white/10 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 hover:bg-white/20 transition-colors">
                    <span className="material-symbols-outlined text-white">album</span>
                    <span className="font-body text-sm font-medium">Bon Iver — 22, A Million</span>
                  </div>
                </div>
              </div>

              {/* Default mini text when not hovered */}
              <div
                className={`transition-all duration-500 ${
                  hoveredBlock === 'music' ? 'opacity-0 max-h-0' : 'opacity-100'
                }`}
              >
                <p className="font-body text-sm text-white/80">
                  Ambient soundscapes &amp; vinyl structures.
                </p>
              </div>
            </div>
          </div>

          {/* Photography Block */}
          <div
            onMouseEnter={() => setHoveredBlock('photography')}
            onMouseLeave={() => setHoveredBlock('none')}
            className={`relative overflow-hidden rounded-[2.5rem] cursor-pointer h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-end bg-canvas ${
              hoveredBlock === 'photography'
                ? 'flex-[3] md:flex-[2.5]'
                : hoveredBlock === 'music'
                ? 'flex-[1] md:flex-[0.5] opacity-20 grayscale scale-[0.98]'
                : 'flex-1'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img
                alt="Photography background"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsswv4-x6-bZRyfeo6fzYASAAde4kj34kBg6qf7Ijl8GHvf7MlzUM3ayXp8v_czwxBq7gsxII2Gei9kZPnCKmAS6iZMqPYx3XcVVj-6EoPPk9qqa3KC3z7tMXVXJjrL1h_JnhY37tm12yhymsWgN0uBS8_u1Ca1qwFkASfsBR6OoDj5dnr3SUxf6Sr94gJvTGQbvI4_7nkW4kS8R_MaBI0UqAvA7uFQN3wAf3k63iSAuo3n38ljKKHGw"
              />
            </div>
            
            {/* Color Overlay */}
            <div className={`absolute inset-0 z-10 transition-colors duration-500 ${
              hoveredBlock === 'photography' ? 'bg-black/15' : 'bg-black/35'
            }`}></div>

            {/* Image Scatter Component on Hover */}
            <AnimatePresence>
              {hoveredBlock === 'photography' && (
                <div className="absolute inset-0 z-20 pointer-events-none">
                  {/* Photo 1 */}
                  <motion.div
                    className="absolute top-[12%] left-[8%] w-48 md:w-56 aspect-square shadow-2xl border-4 border-white rounded-2xl bg-white overflow-hidden"
                    initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                    animate={{ opacity: 1, scale: 1, rotate: -8 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                  >
                    <img
                      src="https://lh3.googleusercontent.com/aida/AP1WRLuh8rEIAUOUSqp5MhntWjt_5TZPzFFaqmur9xVj8_Y4Ys9CDTQgxFhC4FYP7m_WfwSw0dHbiPOTpj4BvC6bSE3_SRi_8_AMvAQQ8QyJQyJcgEMsSigptCzSFFvqZlBCnL36OqYsjDX17GaM6MlVbpNziZWLZVZAZu61pUE1wyTwzPpqDu8eNOqTqCeMviIvZxm-8vWPdn-Poph8nqKs-TWjZ0KBhsm_06FoYnrcZeXFAoUSQcadvq7cf3Ie"
                      className="w-full h-full object-cover"
                      alt="Refined lens photography"
                    />
                  </motion.div>

                  {/* Photo 2 */}
                  <motion.div
                    className="absolute top-[28%] right-[10%] w-52 md:w-64 aspect-square shadow-2xl border-4 border-white rounded-2xl bg-white overflow-hidden"
                    initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                    animate={{ opacity: 1, scale: 1, rotate: 10 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.05 }}
                  >
                    <img
                      src="https://lh3.googleusercontent.com/aida/AP1WRLvpLqfz0IpQg3XywGPLHV4xe0Dhs3aOkZnyFO7qP9Au6F2SbyTnT_j_pZkzTo0AvxqUWuj_2t_jT9m6gltjwo4eQ3xC5MnZcE7kYxgx5kiBAgCNE3V6iIrPzEKSUy_hEw-IMOJu16VUeGwl5iZFpbHKy4uRysf0ijuVfo2qKGzutGbawvZ3v75y6OwV68xOtLuPLUbf1qQrjJxQHIVenUS5aAEiwLh2g7YrRkqPHQahA9KfuDNY47o3IeT9"
                      className="w-full h-full object-cover"
                      alt="Minimalist watch page photography"
                    />
                  </motion.div>

                  {/* Photo 3 */}
                  <motion.div
                    className="absolute bottom-[8%] left-[25%] w-44 md:w-48 aspect-[3/4] shadow-2xl border-4 border-white rounded-2xl bg-white overflow-hidden"
                    initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                    animate={{ opacity: 1, scale: 1, rotate: -4 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.1 }}
                  >
                    <img
                      src="https://lh3.googleusercontent.com/aida/AP1WRLuyvpXAI9ZYCXd27l-ouPiuXpEzewrhJTkbvQ9isriFQ37PTDbxV4PYjDiLCpH0o1EnkGKouD9DnWyCnpOtIhErNRb09RwLfCznJztcHsjh8I8Teha9xwppb7wAnW0eF2QizK5vhF5V_BB6kFVyoADO0MhSeKUgu2Tsxq--iM7fcz6SMNWi7fUfXccXHm68OH8hgnxbwao5WaSJBWkjB5R78vibqLP641kq9zujah6knaX2whWyOMNqh2y3"
                      className="w-full h-full object-cover"
                      alt="High-end travel app photography"
                    />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-20 p-10 md:p-12 w-full text-white">
              <h3 className="font-display text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Photography
              </h3>

              {/* Transition details */}
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  hoveredBlock === 'photography'
                    ? 'opacity-0 max-h-0'
                    : 'opacity-100'
                }`}
              >
                <p className="font-body text-sm text-white/80">
                  Capturing architecture &amp; light through 50mm lenses.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
