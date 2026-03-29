import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const links = [
  { href: "#hero", label: "الرئيسية" },
  { href: "#about", label: "من أنا" },
  { href: "#skills", label: "المهارات" },
  { href: "#projects", label: "الأعمال" },
  { href: "#experience", label: "الخبرات" },
  { href: "#contact", label: "تواصل" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  // Magnetic Hover + Parallax
  const navRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(x, { stiffness: 120, damping: 20 });
  const ry = useSpring(y, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = navRef.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) / 20);
    y.set((e.clientY - (rect.top + rect.height / 2)) / 20);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Hide/Show on scroll
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setShowNav(current < lastScroll || current < 50);
      setLastScroll(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        ref={navRef}
        animate={showNav ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{ duration: 0.4 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: ry,
          rotateY: rx,
        }}
        className="
          fixed top-6 left-1/2 -translate-x-1/2 z-[999]
          bg-slate-950/40 backdrop-blur-2xl
          border border-slate-700/40 shadow-2xl
          rounded-2xl px-8 py-4 max-w-5xl w-[90%]
          transition-all duration-300
        "
      >
        <div className="flex items-center justify-between">

          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.15 }}
            className="text-2xl font-bold tracking-tight"
          >
            <span className="text-sky-400">Osama</span>
            <span className="text-slate-300">.dev</span>
          </motion.div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 text-sm relative">
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: i * 0.08 },
                }}
                whileHover={{
                  scale: 1.25,
                  color: "#38bdf8",
                  textShadow: "0 0 12px rgba(56,189,248,0.8)",
                }}
                className="relative text-slate-300 font-medium group overflow-hidden"
              >
                {link.label}

                {/* Underline Wave */}
                <span className="absolute left-0 -bottom-1 w-full h-[3px] overflow-hidden">
                  <motion.span
                    className="block w-full h-full bg-gradient-to-r from-sky-400 to-cyan-300"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 0.8,
                      ease: "easeInOut",
                    }}
                  />
                </span>

                {/* Sparkle Trail */}
                <motion.span
                  className="absolute left-0 -bottom-1 h-[3px] w-full bg-sky-400/40 blur-md"
                  initial={{ x: "-120%" }}
                  whileHover={{ x: "120%" }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 1.2,
                    ease: "easeInOut",
                  }}
                />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.15 }}
            className="hidden md:inline-flex px-5 py-2 rounded-full bg-sky-400 text-slate-950 font-semibold shadow-lg hover:bg-sky-300 transition"
          >
            تواصل الآن
          </motion.a>

          {/* Mobile Button */}
          <button
            className="md:hidden text-slate-300 text-3xl"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 120, damping: 15 }}
          className="fixed top-0 right-0 h-full w-80 bg-slate-900/95 backdrop-blur-xl border-l border-slate-700 z-[999] p-8"
        >
          <button
            className="text-slate-300 text-4xl mb-10"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <div className="flex flex-col gap-6 text-xl">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-sky-400 transition"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="block mt-12 px-5 py-3 rounded-full bg-sky-400 text-slate-950 text-center font-semibold"
          >
            تواصل الآن
          </a>
        </motion.div>
      )}

      {/* BOTTOM NAV (Mobile) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-xl border-t border-slate-700 flex justify-around py-3 z-[999]">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-slate-300 text-sm hover:text-sky-400 transition"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}


