import { useState, useEffect } from 'react';

const SECTIONS = ['about', 'skills', 'projects', 'interests', 'contact'];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Hide navbar in the hero section, show it past the fold (entering about me/introduction)
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        setIsVisible(window.scrollY >= top - 100);
      } else {
        setIsVisible(window.scrollY >= window.innerHeight - 100);
      }

      // Track active section
      let currentSection = 'about';
      for (const section of SECTIONS) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (window.scrollY >= top - 250) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initialize on load
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-full opacity-0 pointer-events-none'
      } ${
        scrolled
          ? 'bg-canvas/80 backdrop-blur-md py-4 whisper-border border-b'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter flex justify-between items-center w-full">
        {/* Logo */}
        <div className="font-display text-body-lg font-bold text-ink">NMH</div>

        {/* Links */}
        <div className="hidden md:flex gap-12 items-center">
          {SECTIONS.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              onClick={(e) => handleClick(e, section)}
              className={`font-body text-sm uppercase tracking-widest transition-colors duration-300 ${
                activeSection === section
                  ? 'text-electric-blue font-bold'
                  : 'text-steel hover:text-ink'
              }`}
            >
              {section}
            </a>
          ))}
        </div>

        {/* Hire Me CTA Button */}
        <button
          onClick={() => {
            const contactEl = document.getElementById('contact');
            contactEl?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-secondary-accent text-canvas px-8 py-3 rounded-full font-body text-sm uppercase tracking-widest active:scale-95 hover:bg-white hover:text-canvas transition-all duration-300 font-bold"
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
}
