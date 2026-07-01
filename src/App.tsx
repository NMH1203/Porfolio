import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="bg-canvas text-ink font-body min-h-screen relative overflow-x-hidden antialiased">
      {/* Top sticky Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Main Sections Wrapper */}
      <main className="relative z-10">
        <About />
        <Skills />
        <Projects />
        <Interests />
        <Contact />
      </main>
    </div>
  );
}
