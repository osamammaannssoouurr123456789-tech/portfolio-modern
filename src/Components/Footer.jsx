import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative mt-40 bg-slate-950 pt-32 pb-14 overflow-hidden border-t border-slate-800">

      {/* === GALAXY NEBULA === */}
      <motion.div
        className="absolute w-[1200px] h-[1200px] bg-purple-600/25 blur-[240px] rounded-full -top-[500px] -left-[500px]"
        animate={{ x: [0, 70, -70, 0], y: [0, -60, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[1000px] h-[1000px] bg-cyan-500/25 blur-[220px] rounded-full top-[400px] -right-[400px]"
        animate={{ x: [0, -70, 70, 0], y: [0, 60, -60, 0] }}
        transition={{ duration: 30, repeat: Infinity }}
      />

      {/* === STARFIELD + SHOOTING STARS === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Static starfield */}
        <motion.div
          className="absolute inset-0 bg-[url('/starfield.png')] bg-cover bg-center opacity-40 mix-blend-screen"
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Floating stars */}
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] bg-cyan-300 rounded-full"
            animate={{
              x: [0, Math.random() * 300 - 150, 0],
              y: [0, Math.random() * 300 - 150, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
          />
        ))}

        {/* Shooting stars */}
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[2px] w-[140px] bg-gradient-to-r from-transparent to-cyan-400/80 rounded-full"
            animate={{
              x: ["-20%", "120%"],
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeOut",
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* === LASER BORDER === */}
      <motion.div
        className="absolute inset-0 border-t border-sky-400/10"
        animate={{
          boxShadow: [
            "0 0 0px rgba(56,189,248,0)",
            "0 0 35px rgba(56,189,248,0.5)",
            "0 0 0px rgba(56,189,248,0)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* === CONTENT === */}
      <div className="relative mx-auto max-w-7xl px-6">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <motion.h2
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-5xl font-bold tracking-tight drop-shadow-[0_0_25px_rgba(56,189,248,0.7)]"
          >
            <span className="text-sky-400">Osama</span>
            <span className="text-slate-300">.dev</span>
          </motion.h2>

          <p className="text-slate-400 mt-3 text-lg">
            بناء تجارب ويب حديثة، سريعة، ومليئة بالحركة.
          </p>
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap justify-center gap-10 text-slate-300 text-lg mb-16"
        >
          {["الرئيسية", "من أنا", "المهارات", "الأعمال", "الخبرات", "تواصل"].map(
            (item, i) => (
              <motion.a
                key={i}
                href={`#${["hero", "about", "skills", "projects", "experience", "contact"][i]}`}
                whileHover={{
                  scale: 1.2,
                  color: "#38bdf8",
                  textShadow: "0 0 12px rgba(56,189,248,0.8)",
                }}
                transition={{ type: "spring", stiffness: 200 }}
                className="cursor-pointer font-medium"
              >
                {item}
              </motion.a>
            )
          )}
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex justify-center gap-6 mb-16"
        >
          {[
            { name: "github", url: "https://github.com" },
            { name: "linkedin", url: "https://linkedin.com" },
            { name: "twitter", url: "https://twitter.com" },
            { name: "facebook", url: "https://facebook.com" },
          ].map((icon) => (
            <motion.a
              key={icon.name}
              href={icon.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.3, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              className="h-14 w-14 rounded-2xl bg-slate-900/60 border border-slate-700 flex items-center justify-center backdrop-blur hover:border-sky-400 transition-all shadow-lg"
            >
              <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon.name}/${icon.name}-original.svg`}
                className="h-7 w-7"
                alt={icon.name}
              />
            </motion.a>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="h-px bg-slate-800 mb-10 mx-auto"
        />

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center text-slate-500 text-sm leading-relaxed"
        >
          © {new Date().getFullYear()} Osama — جميع الحقوق محفوظة.
          <br />
          تم البناء باستخدام React, Vite, Tailwind v4, Framer Motion.
        </motion.p>
      </div>
    </footer>
  );
}

