import { motion } from 'framer-motion';

export default function Contact() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <footer
      className="bg-canvas py-section-gap px-safe-margin border-t border-whisper relative overflow-hidden"
      id="contact"
    >
      {/* Background Watermark */}
      <div className="absolute -top-10 left-safe-margin pointer-events-none select-none">
        <span className="text-[14vw] font-display font-extrabold text-steel/[0.08] leading-none block">
          Contact
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-6xl text-ink font-bold leading-tight mb-20 tracking-tight">
            Let's build something <br />
            extraordinary.
          </h2>
        </motion.div>

        {/* Contact Info and Social Links */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Email and Phone */}
          <div className="space-y-10">
            <motion.div className="group cursor-pointer" variants={itemVariants}>
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-accent block mb-2 font-bold">
                Email
              </span>
              <a
                href="mailto:hello@nmh.studio"
                className="font-display text-3xl md:text-4xl font-bold text-ink group-hover:text-electric-blue transition-colors duration-300"
              >
                hello@nmh.studio
              </a>
            </motion.div>
            <motion.div className="group cursor-pointer" variants={itemVariants}>
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-accent block mb-2 font-bold">
                Phone
              </span>
              <a
                href="tel:+84900000000"
                className="font-display text-3xl md:text-4xl font-bold text-ink group-hover:text-electric-blue transition-colors duration-300"
              >
                +84 90 000 0000
              </a>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div
            className="flex flex-wrap gap-x-12 gap-y-4 text-sm font-mono uppercase tracking-widest text-steel"
            variants={itemVariants}
          >
            <a
              className="hover:text-electric-blue transition-colors duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="hover:text-electric-blue transition-colors duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="hover:text-electric-blue transition-colors duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </motion.div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="mt-28 pt-12 border-t border-whisper flex flex-col md:flex-row justify-between text-steel font-mono text-[10px] uppercase tracking-widest gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p>© 2026 NMH. Crafted with precision &amp; React.</p>
          <p>Curated in Saigon.</p>
        </motion.div>
      </div>
    </footer>
  );
}
