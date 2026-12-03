import MidnightSky from "./components/MidnightSky";
import CommandPalette from "./components/CommandPalette";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#080b18] text-[#f1f0f5]">
      <MidnightSky />
      <CommandPalette />

      <a
        href="#home"
        className="visually-hidden fixed top-3 left-3 z-[60] rounded-full bg-[#a99bff] px-4 py-2 text-xs font-medium text-[#080b18]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Achievements />
        <Skills />
        <About />
      </main>

      <div className="relative z-10">
        <Contact />
      </div>
    </div>
  );
}
