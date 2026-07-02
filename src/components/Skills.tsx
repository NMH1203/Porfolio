import { motion } from 'framer-motion';

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      className="py-section-gap px-safe-margin bg-surface-container-lowest overflow-hidden relative"
      id="skills"
    >
      {/* Decorative Background Code Snippets */}
      <div className="code-float absolute top-20 right-10 hidden lg:block select-none opacity-40">
        {"const [isLoaded, setIsLoaded] = useState(true);"}
      </div>
      <div className="code-float absolute bottom-20 left-10 hidden lg:block select-none opacity-40">
        {"export default function Skills() { return <Main />; }"}
      </div>

      {/* Background Watermark */}
      <div className="absolute -top-10 left-safe-margin pointer-events-none select-none">
        <span className="text-[14vw] font-display font-extrabold text-ink/[0.02] leading-none block">
          Skills
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-secondary-accent mb-2 block">
            Capabilities
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink font-bold tracking-tight">
            Skills & Expertise
          </h2>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* 1. Featured Anchor Card: Data Engineering & Architecture */}
          <motion.div
            className="md:col-span-8 bento-card whisper-border whisper-shadow flex flex-col justify-between min-h-[500px] text-ink"
            variants={cardVariants}
          >
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-widest text-steel mb-6 block">
                Core Specialization
              </span>
              <h3 className="font-display text-3xl md:text-5xl text-secondary-accent font-bold tracking-tight mb-8 leading-tight">
                Data Engineering &amp; Architecture.
              </h3>
              <p className="font-body text-base md:text-lg text-steel leading-relaxed mb-12">
                Designing robust ingestion pipelines, structured data modeling layers, and programmatic ETL workflows with high architectural precision.
              </p>
            </div>
            <div className="space-y-6 w-full">
              <div className="flex justify-between items-end border-b border-whisper pb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-steel block mb-2 tracking-wider">
                    ETL / ELT Pipelines
                  </span>
                  <span className="font-display text-xl md:text-2xl text-ink font-bold">
                    Trích xuất, Biến đổi, Tải dữ liệu
                  </span>
                </div>
                <span className="text-secondary-accent font-mono text-[10px] uppercase tracking-wider mb-1">
                  Data Flow
                </span>
              </div>
              <div className="flex justify-between items-end border-b border-whisper pb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-steel block mb-2 tracking-wider">
                    API Integration &amp; Logic
                  </span>
                  <span className="font-display text-xl md:text-2xl text-ink font-bold">
                    Giao tiếp &amp; Lấy dữ liệu dịch vụ
                  </span>
                </div>
                <span className="text-secondary-accent font-mono text-[10px] uppercase tracking-wider mb-1">
                  System API
                </span>
              </div>
              <div className="flex justify-between items-end border-b border-whisper pb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-steel block mb-2 tracking-wider">
                    Object-Oriented Programming (OOP)
                  </span>
                  <span className="font-display text-xl md:text-2xl text-ink font-bold">
                    System Design &amp; Cấu trúc hệ thống
                  </span>
                </div>
                <span className="text-secondary-accent font-mono text-[10px] uppercase tracking-wider mb-1">
                  OOP Core
                </span>
              </div>
            </div>
          </motion.div>

          {/* 2. Languages Card */}
          <motion.div
            className="md:col-span-4 bg-surface-container-low rounded-[2.5rem] p-10 whisper-border whisper-shadow flex flex-col justify-between md:translate-y-12 transition-transform duration-500 hover:translate-y-10 text-ink border border-outline"
            variants={cardVariants}
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-steel mb-8 block">
                Languages
              </span>
              <div className="space-y-8">
                <div className="group">
                  <span className="font-display text-3xl font-bold tracking-tighter block group-hover:text-electric-blue transition-colors duration-300">
                    English
                  </span>
                  <span className="text-steel/60 font-mono uppercase text-[10px] tracking-wider">
                    Professional Full Fluency
                  </span>
                </div>
                <div className="group">
                  <span className="font-display text-3xl font-bold tracking-tighter block group-hover:text-electric-blue transition-colors duration-300">
                    Vietnamese
                  </span>
                  <span className="text-steel/60 font-mono uppercase text-[10px] tracking-wider">
                    Native Fluency
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center border-t border-ink/5 pt-8 mt-12">
              <span className="material-symbols-outlined text-steel/20 text-4xl">
                translate
              </span>
              <span className="font-mono text-xs text-steel uppercase tracking-wider">
                Bilingual Proficiency
              </span>
            </div>
          </motion.div>

          {/* 3. Data Stack & Modeling Card */}
          <motion.div
            className="md:col-span-5 bento-card whisper-border whisper-shadow flex flex-col justify-between text-ink"
            variants={cardVariants}
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-steel mb-10 block">
                Data Stack &amp; Tooling
              </span>
              <div className="grid grid-cols-2 gap-y-10 gap-x-4">
                <div className="group cursor-pointer">
                  <p className="font-display text-lg md:text-xl font-bold tracking-tight mb-1 text-ink group-hover:text-secondary-accent transition-colors">
                    Python &amp; C++
                  </p>
                  <span className="text-[10px] text-steel font-mono block mb-1">Languages</span>
                  <div className="h-[2px] w-8 bg-electric-blue group-hover:w-full transition-all duration-500 ease-out"></div>
                </div>
                <div className="group cursor-pointer">
                  <p className="font-display text-lg md:text-xl font-bold tracking-tight mb-1 text-ink group-hover:text-secondary-accent transition-colors">
                    SQL &amp; MySQL
                  </p>
                  <span className="text-[10px] text-steel font-mono block mb-1">Database Queries</span>
                  <div className="h-[2px] w-8 bg-electric-blue group-hover:w-full transition-all duration-500 ease-out"></div>
                </div>
                <div className="group cursor-pointer">
                  <p className="font-display text-lg md:text-xl font-bold tracking-tight mb-1 text-ink group-hover:text-secondary-accent transition-colors">
                    ERD &amp; Modeling
                  </p>
                  <span className="text-[10px] text-steel font-mono block mb-1">Normalization &amp; Design</span>
                  <div className="h-[2px] w-8 bg-electric-blue group-hover:w-full transition-all duration-500 ease-out"></div>
                </div>
                <div className="group cursor-pointer">
                  <p className="font-display text-lg md:text-xl font-bold tracking-tight mb-1 text-ink group-hover:text-secondary-accent transition-colors">
                    Linux CLI &amp; Git
                  </p>
                  <span className="text-[10px] text-steel font-mono block mb-1">OS Shell &amp; Versioning</span>
                  <div className="h-[2px] w-8 bg-electric-blue group-hover:w-full transition-all duration-500 ease-out"></div>
                </div>
              </div>
            </div>
            <div className="pt-12 mt-12 border-t border-ink/5">
              <p className="font-body text-sm text-steel italic">
                Actively learning Linux shell scripting, normal forms, and schema optimization.
              </p>
            </div>
          </motion.div>

          {/* 4. Frontend Development Card */}
          <motion.div
            className="md:col-span-7 bg-surface-container-low text-ink rounded-[2.5rem] p-12 whisper-shadow flex flex-col justify-between hover:translate-y-[-4px] transition-transform duration-500 border border-outline"
            variants={cardVariants}
          >
            <div>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 rounded-full border border-secondary-accent/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary-accent text-3xl">
                    terminal
                  </span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-secondary-accent">
                  Frontend Development
                </h3>
              </div>
              <p className="font-body text-base md:text-lg text-steel leading-relaxed mb-10 max-w-lg">
                Building atomic component libraries and high-performance user interfaces using modern web technologies, React state engines, and modular styles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-widest text-ink">
                React 18+
              </span>
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-widest text-ink">
                Next.js
              </span>
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-widest text-ink">
                TypeScript
              </span>
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-widest text-ink">
                Tailwind CSS
              </span>
              <span className="px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-widest text-ink">
                Design Tokens
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
