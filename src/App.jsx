import Navbar from "./Components/Navbar.jsx";
import Hero from "./Components/Hero.jsx";
import About from "./Components/About.jsx";
import Skills from "./Components/Skills.jsx";
import Projects from "./Components/Projects.jsx";
import Experience from "./Components/Experience.jsx";
import Contact from "./Components/Contact.jsx";
import Footer from "./Components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* شريط التنقل */}
      <Navbar />

      {/* المحتوى الرئيسي */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* الفوتر */}
      <Footer />
    </div>
  );
}
