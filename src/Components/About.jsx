import { motion } from "framer-motion";
import { aboutData } from "../data.js";
import { MotionSection, fadeInUp } from "./motion.jsx";

export default function About() {
  return (
    <MotionSection
      id="about"
      className="relative py-48 bg-slate-950 border-t border-slate-800 overflow-hidden"
    >
      {/* === GALAXY NEBULA BACKGROUND === */}
      <motion.div
        className="absolute w-[1200px] h-[1200px] bg-purple-600/20 blur-[220px] rounded-full -top-60 -left-60"
        animate={{ x: [0, 60, -60, 0], y: [0, -40, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[900px] h-[900px] bg-cyan-500/20 blur-[200px] rounded-full top-40 -right-40"
        animate={{ x: [0, -60, 60, 0], y: [0, 40, -40, 0] }}
        transition={{ duration: 24, repeat: Infinity }}
      />

      {/* === STARFIELD BACKGROUND (MATCHING HERO) === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-[url('/starfield.png')] bg-cover bg-center opacity-40 mix-blend-screen"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Floating Stars */}
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300 rounded-full"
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
      </div>

      {/* === LASER BORDER === */}
      <motion.div
        className="absolute inset-0 border-t border-sky-400/20"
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
      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-20">

        {/* LEFT SIDE */}
        <div>
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(56,189,248,0.6)]"
            variants={fadeInUp}
          >
            {aboutData.title}
          </motion.h2>

          <motion.p
            className="text-slate-300 leading-relaxed mb-10 text-lg"
            variants={fadeInUp}
          >
            {aboutData.description}
          </motion.p>

          {/* HIGHLIGHTS */}
          <motion.div
            className="grid md:grid-cols-2 gap-4"
            variants={fadeInUp}
          >
            {aboutData.highlights.map((item) => (
              <motion.div
                key={item}
                className="
                  p-4 rounded-xl bg-slate-900/40 border border-slate-800 
                  hover:border-sky-400/40 transition-all shadow-lg backdrop-blur-xl 
                  flex gap-3 items-start relative overflow-hidden
                "
                whileHover={{ scale: 1.05, x: 8 }}
              >
                {/* Glow Pulse */}
                <motion.div
                  className="absolute inset-0 bg-sky-400/10 blur-xl"
                  animate={{ opacity: [0.1, 0.4, 0.1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                <motion.span
                  className="h-3 w-3 rounded-full bg-accent mt-1"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                <span className="text-slate-200 relative z-10">{item}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* SKILLS BAR */}
          <motion.div className="mt-12 space-y-6" variants={fadeInUp}>
            <p className="text-slate-400 text-sm">مهاراتي الأساسية</p>

            {[
              { name: "React / Next.js", level: 95 },
              { name: "Node.js / Express", level: 90 },
              { name: "UI/UX & Motion Design", level: 98 },
              { name: "Database & APIs", level: 85 },
            ].map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-slate-300 text-sm mb-1">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <motion.div
                  className="h-2 bg-slate-800 rounded-full overflow-hidden"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.4 }}
                >
                  <div className="h-full bg-gradient-to-r from-sky-400 to-cyan-300" />
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT SIDE — 3D PANEL */}
        <motion.div
          className="
            relative bg-slate-900/40 backdrop-blur-2xl border border-slate-800 
            rounded-3xl p-12 shadow-2xl
          "
          variants={fadeInUp}
          whileHover={{ scale: 1.05, rotateX: 6, rotateY: -6 }}
          transition={{ type: "spring", stiffness: 120 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Glow Aura */}
          <motion.div
            className="absolute -inset-10 bg-sky-500/10 blur-3xl rounded-3xl"
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <h3 className="text-3xl font-semibold text-sky-300 mb-6">
            من أنا؟
          </h3>

          <p className="text-slate-300 leading-relaxed mb-10 text-lg">
            مطور ويب متخصص في بناء واجهات تفاعلية، أنيميشن متقدمة، وتجارب مستخدم
            حديثة تشبه التطبيقات العالمية. أعشق التفاصيل الدقيقة، الحركة
            السينمائية، والتصميم النظيف.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { label: "خبرة", value: "4+" },
              { label: "مشاريع", value: "30+" },
              { label: "عملاء", value: "15+" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 shadow-lg"
                whileHover={{ scale: 1.15 }}
              >
                <p className="text-3xl font-bold text-sky-400">{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* TIMELINE */}
          <div className="mt-12">
            <h4 className="text-lg font-semibold text-sky-300 mb-4">
              رحلتي المهنية
            </h4>

            <div className="space-y-6 border-l border-slate-700 pl-6">
              {[
                { year: "2020", text: "بدأت رحلتي في تطوير الويب." },
                { year: "2021", text: "تخصصت في React وواجهات المستخدم." },
                { year: "2022", text: "بدأت العمل الحر مع عملاء عالميين." },
                { year: "2023", text: "طورت أنظمة كاملة باستخدام Node.js." },
                { year: "2024", text: "بنيت واجهات Motion متقدمة." },
              ].map((item) => (
                <motion.div
                  key={item.year}
                  className="relative"
                  whileHover={{ x: 10 }}
                >
                  <span className="absolute -left-3 top-1 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
                  <p className="text-sky-300 font-semibold">{item.year}</p>
                  <p className="text-slate-300 text-sm">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </MotionSection>
  );
}
