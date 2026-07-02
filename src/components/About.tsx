import { motion } from 'framer-motion';

export default function About() {
  return (
    <section
      className="relative z-20 py-section-gap px-safe-margin bg-canvas overflow-hidden"
      id="about"
    >
      {/* Background Watermark */}
      <div className="absolute -top-10 left-safe-margin pointer-events-none select-none">
        <span className="text-[14vw] font-display font-extrabold text-steel/[0.08] leading-none block">
          About
        </span>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center relative z-10">
        {/* Left Side: Portrait Image */}
        <motion.div
          className="md:col-span-5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] whisper-border whisper-shadow bg-surface-container">
            <img
              alt="Editorial portrait of NMH"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx2nT8IMqS_vfODxDSzqIeqHlxJYM3xj50F6Tcywry-3eaRwlfOwv7L5C1nGoXqshZ-KhzFNom-OE-rI3IPXtHBBRITTEYlrpsGLTFmTSu2jKbtjyGn5cYalkUAJ-6DCM5_BPKieOYWKMZyzx0KHhCV5CeiZ0IcoWSQG2pxbnl7VKtyyx33vmEm0dT7tjx6dbXJXNY7mZhnKXH4Qfy3dPhBbxGvItiIQDxtThbYd1NaaaiuQrP9TaasA"
            />
          </div>
        </motion.div>

        {/* Right Side: Copy & 4-Part Grid */}
        <motion.div
          className="md:col-span-7 flex flex-col justify-center text-ink"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-secondary-accent mb-4 block">
            Profile / Tech Journey
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink font-bold tracking-tight mb-2 leading-[1.1]">
            Nguyễn Minh Hoàng
          </h2>
          <span className="font-mono text-xs text-steel uppercase tracking-widest mb-10 block">
            Computer Science &amp; ICT Student // Data Engineering Focus
          </span>

          {/* 4-Part Journey Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 mb-12">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-accent block mb-2 font-bold">
                01 // Journey to Technology
              </span>
              <p className="font-body text-sm text-steel leading-relaxed">
                Started in Computer Science &amp; ICT, building a solid foundation in programming paradigms (C++, Java), Linux operating systems, and system workflows.
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-accent block mb-2 font-bold">
                02 // Turning Point in Data Engineering
              </span>
              <p className="font-body text-sm text-steel leading-relaxed">
                Realized a passion for high-throughput architecture rather than front-facing views, shifting focus to ETL pipeline construction, databases (MySQL), and managing data warehouses.
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-accent block mb-2 font-bold">
                03 // Soft Skills &amp; Work Ethic
              </span>
              <p className="font-body text-sm text-steel leading-relaxed">
                High discipline, analytical problem-solving, structured documentation, and collaborative team communication.
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-accent block mb-2 font-bold">
                04 // Current Goals
              </span>
              <p className="font-body text-sm text-steel leading-relaxed">
                Designing robust, real-time data ingestion architectures, master-level query optimization, and active system scaling.
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-8">
            <a
              className="group flex items-center gap-2 text-electric-blue font-bold text-lg hover:text-ink transition-colors duration-300"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-300">
                arrow_forward
              </span>
            </a>
            <a
              className="group flex items-center gap-2 text-electric-blue font-bold text-lg hover:text-ink transition-colors duration-300"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-300">
                arrow_forward
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
