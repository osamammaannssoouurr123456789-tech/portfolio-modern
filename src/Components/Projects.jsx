import { motion } from "framer-motion";
import { projectsData } from "../data.js";
import { MotionSection, fadeInUp } from "./motion.jsx";

export default function Projects() {
  return (
    <MotionSection
      id="projects"
      className="relative py-36 border-t border-slate-800 bg-slate-950 overflow-hidden"
    >
      {/* === GALAXY NEBULA (خفيفة مثل الهيرو) === */}
      <motion.div
        className="absolute w-[1100px] h-[1100px] bg-purple-600/20 blur-[200px] rounded-full -top-60 -left-60"
        animate={{ x: [0, 60, -60, 0], y: [0, -50, 50, 0] }}
        transition={{ duration: 22, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[900px] h-[900px] bg-cyan-500/20 blur-[180px] rounded-full top-40 -right-40"
        animate={{ x: [0, -60, 60, 0], y: [0, 50, -50, 0] }}
        transition={{ duration: 26, repeat: Infinity }}
      />

      {/* === STARFIELD BACKGROUND (نفس الهيرو) === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-[url('/starfield.png')] bg-cover bg-center opacity-40 mix-blend-screen"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Floating Stars / Meteors */}
        {Array.from({ length: 55 }).map((_, i) => (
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
      </div>

      {/* === LASER BORDER (خفيف مثل الهيرو) === */}
      <motion.div
        className="absolute inset-0 border-t border-sky-400/10"
        animate={{
          boxShadow: [
            "0 0 0px rgba(56,189,248,0)",
            "0 0 30px rgba(56,189,248,0.4)",
            "0 0 0px rgba(56,189,248,0)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* === CONTENT === */}
      <div className="mx-auto max-w-7xl px-4 relative z-10">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-16 bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(56,189,248,0.6)]"
          variants={fadeInUp}
        >
          الأعمال والمشاريع
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projectsData.map((project) => (
            <motion.article
              key={project.title}
              className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between backdrop-blur-xl shadow-xl hover:shadow-cyan-500/20 transition-all hover:-translate-y-2 relative overflow-hidden"
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
            >
              {/* Shine Sweep */}
              <motion.div
                initial={{ x: "-150%" }}
                whileHover={{ x: "150%" }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
              />

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 text-sky-300 drop-shadow">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Extra Info */}
              <div className="space-y-1 mb-4 text-xs text-slate-400">
                {project.duration && (
                  <p>
                    <span className="text-sky-300">المدة:</span> {project.duration}
                  </p>
                )}
                {project.role && (
                  <p>
                    <span className="text-sky-300">الدور:</span> {project.role}
                  </p>
                )}
                {project.client && (
                  <p>
                    <span className="text-sky-300">العميل:</span> {project.client}
                  </p>
                )}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <motion.span
                    key={t}
                    whileHover={{ scale: 1.15 }}
                    className="px-2 py-1 rounded-full bg-slate-800 text-xs text-slate-200 border border-slate-700 shadow"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>

              {/* Steps */}
              {project.steps && (
                <div className="mb-4">
                  <h4 className="text-sky-300 text-sm font-semibold mb-2">
                    مراحل العمل
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-400">
                    {project.steps.map((step, i) => (
                      <motion.li
                        key={i}
                        whileHover={{ x: 6 }}
                        className="flex items-center gap-2"
                      >
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#38bdf8]" />
                        {step}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Results */}
              {project.results && (
                <div className="mb-4">
                  <h4 className="text-sky-300 text-sm font-semibold mb-2">
                    النتائج
                  </h4>
                  <p className="text-xs text-slate-400">{project.results}</p>
                </div>
              )}

              {/* Button */}
              <motion.a
                href={project.link}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 0 25px rgba(56,189,248,0.6)",
                }}
                className="mt-auto inline-block px-4 py-2 rounded-xl bg-sky-400 text-slate-900 font-semibold text-xs shadow-lg hover:bg-sky-300 transition"
              >
                عرض التفاصيل
              </motion.a>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

