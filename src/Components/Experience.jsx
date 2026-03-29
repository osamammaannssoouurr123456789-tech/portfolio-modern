import { motion } from "framer-motion";
import { experienceData } from "../data.js";
import { MotionSection, fadeInUp } from "./motion.jsx";

export default function Experience() {
  return (
    <MotionSection
      id="experience"
      className="relative py-48 bg-slate-950 border-t border-slate-800 overflow-hidden"
    >
      {/* === GALAXY NEBULA (محسّنة) === */}
      <motion.div
        className="absolute w-[1300px] h-[1300px] bg-purple-600/25 blur-[240px] rounded-full -top-[500px] -left-[500px]"
        animate={{ x: [0, 80, -80, 0], y: [0, -60, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[1100px] h-[1100px] bg-cyan-500/25 blur-[220px] rounded-full top-[400px] -right-[400px]"
        animate={{ x: [0, -80, 80, 0], y: [0, 60, -60, 0] }}
        transition={{ duration: 30, repeat: Infinity }}
      />

      {/* === STARFIELD (نفس الهيرو) === */}
      <div className="absolute inset-0 opacity-40 bg-[url('/starfield.png')] bg-cover bg-center mix-blend-screen pointer-events-none" />

      {/* === FLOATING PARTICLES (أصغر + أنعم) === */}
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
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
        />
      ))}

      {/* === LASER BORDER (أخف + أنعم) === */}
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

        {/* TITLE */}
        <motion.h2
          className="text-6xl md:text-7xl font-bold mb-28 bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_45px_rgba(56,189,248,0.8)] text-center"
          variants={fadeInUp}
        >
          الخبرات العملية
        </motion.h2>

        {/* EXPERIENCE LIST */}
        <div className="space-y-24">
          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.role + exp.company}
              className="
                relative p-10 rounded-3xl 
                bg-slate-900/40 backdrop-blur-2xl 
                border border-slate-800 shadow-xl
                overflow-hidden
              "
              variants={fadeInUp}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.06 }}
            >
              {/* HOLOGRAM GRID */}
              <motion.div
                className="absolute inset-0 opacity-15 bg-[linear-gradient(90deg,rgba(56,189,248,0.2)_1px,transparent_1px),linear-gradient(rgba(56,189,248,0.2)_1px,transparent_1px)] bg-[size:55px_55px]"
                animate={{ opacity: [0.1, 0.25, 0.1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Glow Aura */}
              <motion.div
                className="absolute -inset-12 bg-sky-500/10 blur-3xl rounded-3xl"
                animate={{ opacity: [0.25, 0.6, 0.25] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* Shine Sweep */}
              <motion.div
                initial={{ x: "-150%" }}
                whileHover={{ x: "150%" }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
              />

              {/* HEADER */}
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
                <h3 className="text-3xl font-semibold text-sky-300 drop-shadow-xl">
                  {exp.role} — {exp.company}
                </h3>
                <span className="text-sm text-slate-400">{exp.period}</span>
              </div>

              {/* DETAILS */}
              <ul className="text-slate-300 space-y-3 mb-10 text-sm leading-relaxed">
                {exp.details.map((d, i) => (
                  <motion.li
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-3"
                  >
                    <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8] mt-1" />
                    {d}
                  </motion.li>
                ))}
              </ul>

              {/* TECH USED */}
              {exp.tech && (
                <div className="mb-10">
                  <h4 className="text-sky-300 text-sm font-semibold mb-3">
                    التقنيات المستخدمة
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {exp.tech.map((t) => (
                      <motion.span
                        key={t}
                        whileHover={{ scale: 1.2 }}
                        className="
                          px-3 py-1 rounded-full bg-slate-800/60 
                          text-xs text-slate-200 border border-slate-700
                          shadow-md
                        "
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}

              {/* CHALLENGES */}
              {exp.challenges && (
                <div className="mb-10">
                  <h4 className="text-sky-300 text-sm font-semibold mb-3">
                    التحديات
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {exp.challenges}
                  </p>
                </div>
              )}

              {/* RESULTS */}
              {exp.results && (
                <div className="mb-10">
                  <h4 className="text-sky-300 text-sm font-semibold mb-3">
                    النتائج
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {exp.results}
                  </p>
                </div>
              )}

              {/* TIMELINE */}
              {exp.timeline && (
                <div className="mt-10">
                  <h4 className="text-sky-300 text-sm font-semibold mb-3">
                    مراحل العمل
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-400">
                    {exp.timeline.map((step, i) => (
                      <motion.li
                        key={i}
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-2"
                      >
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#38bdf8]" />
                        {step}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

