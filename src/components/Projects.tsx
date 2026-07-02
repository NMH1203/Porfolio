import { motion } from 'framer-motion';

interface Project {
  title: string;
  category: string;
  image: string;
  actionText: string;
}

const PROJECTS: Project[] = [
  {
    title: 'Sonic Forms',
    category: 'Project I Have Done',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfZU7IitkVbPmRqlwX3UjLkbIvZh8BAHA7uJRtGytJJvpmQx8wCStmvpBsHBq1jbQjL8TroeKSLZdgL7U1m5gP8vOmp9fqKdY97rOoZuFG91boG6qX9vB76TqzqBzWufoTcfnqXyCwZLZcSvRFYi7y3kORBw31hCFz0PuONuhC4dAkukMw1KabHuDnrqwd_Xv7LbAFOeXuiUbNSH7-ntYyhStbhQtRJs2U1wIlqhJyI3L0pqjVSCjQmw',
    actionText: 'Case Study',
  },
  {
    title: 'Aura Minimalist',
    category: 'E-commerce',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc6vLJFvFtuW68WODHW3PrzRWldEMrr08bdbAirm-5gS_ZUq6b942rh5ge4vamneeZBzk7k_SIer79S1z-7IBWBqd0JJtjZiFHMM2mmaM06BQHhMTNJxRabMkrZ81lpFdefCuiqFA2ZXawt2tIWObK1pHgeya2BbkwtTQdgGk-dxUhPcAJOEgnnheBbKCGKRSk71cI4BfhiypUN3RDsCzch-D2XMNySUiCf01J4UfoEa4Mc__BgmGhmA',
    actionText: 'View Project',
  },
  {
    title: 'Voyage Luxe',
    category: 'Mobile App',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7Ia8QxyFnaEsJAK1hgSWBJ_GMqqQYwp-upDlRt4iVo3wPnMkydFUi3GN6G7sso3Yu-1tIbx0pAabrjLKYbqhaEcQCHviccQHL3Je27JyR6H6f_8YQ_RjdcgTRRUI3J5eshh3Vgz1wWDjNJzz0xQ1VCDWJ61kQCDmVMDf_LuE9dvO0smwzU5qvzf6JBmYfPEEV_Hl18sNEzOMI2luF4AaDI5B9otO5yn95aK_dRjzIHVMfZofky08fzQ',
    actionText: 'Case Study',
  },
  {
    title: 'Data Core',
    category: 'Dashboard',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQleHzi4yFqlfalbIQBZAqc_TvrZULc0J-Q6raJC_K8omwf9MLDd_clhybZc7x_L-AVFH6jRXR8XsmPwC_oWUSVsmfQmLyjnDuX0FsWWePMlebrOujYHoRQio8IMNIhMiDbpOakUbAhDqzCzSLDN2-MCcP_Cc_yIu3BN1JTHyFp7G1pUGaM15NhiZrGpD6y0Gvf-D7_Vf-c_SA7Yc-hzLqAKgs26wAHmIjMiGZ-oBmol-nefNl3LvPBQ',
    actionText: 'Explore',
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      className="py-section-gap px-safe-margin bg-canvas relative overflow-hidden"
      id="projects"
    >
      {/* Background Watermark */}
      <div className="absolute -top-10 left-safe-margin pointer-events-none select-none">
        <span className="text-[14vw] font-display font-extrabold text-steel/[0.08] leading-none block">
          Projects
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
            Selected Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink font-bold tracking-tight">
            Case Studies
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              className="md:col-span-6 h-[400px] md:h-[500px] rounded-[2.5rem] bg-canvas text-white overflow-hidden relative group whisper-shadow cursor-pointer border border-outline"
              variants={cardVariants}
            >
              {/* Image Container with Zoom Effect */}
              <div className="absolute inset-0 z-0">
                <img
                  alt={project.title}
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-out"
                  src={project.image}
                  loading="lazy"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Card Content */}
              <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end items-start">
                <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-accent mb-2 block font-bold">
                  {project.category}
                </span>
                <h4 className="font-display text-3xl md:text-4xl font-bold mb-6 tracking-tight">
                  {project.title}
                </h4>
                <button className="bg-white text-ink px-8 py-3 rounded-full font-body text-xs uppercase tracking-widest font-bold group-hover:bg-electric-blue group-hover:text-white transition-all duration-300 transform active:scale-95">
                  {project.actionText}
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
