import { motion } from "framer-motion";

const skillCategories = [
  {
    category: "أساسيات الواجهة الأمامية",
    icon: "🎨",
    skills: [
      { name: "React", level: 90, icon: "⚛️" },
      { name: "TypeScript", level: 80, icon: "🔷" },
      { name: "JavaScript", level: 88, icon: "🟨" },
      { name: "HTML5", level: 95, icon: "🧱" },
    ],
  },
  {
    category: "التصميم والتنسيق",
    icon: "✨",
    skills: [
      { name: "Tailwind CSS", level: 85, icon: "💨" },
      { name: "CSS3", level: 90, icon: "🎭" },
      { name: "Bootstrap", level: 75, icon: "🅱️" },
      { name: "Framer Motion", level: 75, icon: "🎬" },
    ],
  },
  {
    category: "الأدوات والنظام البيئي",
    icon: "🛠️",
    skills: [
      { name: "Next.js", level: 70, icon: "▲" },
      { name: "Git & GitHub", level: 82, icon: "🐙" },
      { name: "Vite", level: 78, icon: "⚡" },
      { name: "Figma", level: 65, icon: "🖌️" },
    ],
  },
];

// Animation Variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-40 bg-slate-950 border-t border-slate-800 overflow-hidden"
    >

      {/* === GALAXY NEBULA === */}
      <motion.div
        className="absolute w-[1100px] h-[1100px] bg-purple-600/25 blur-[220px] rounded-full -top-60 -left-60"
        animate={{ x: [0, 60, -60, 0], y: [0, -50, 50, 0] }}
        transition={{ duration: 22, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[900px] h-[900px] bg-cyan-500/25 blur-[200px] rounded-full top-40 -right-40"
        animate={{ x: [0, -60, 60, 0], y: [0, 50, -50, 0] }}
        transition={{ duration: 26, repeat: Infinity }}
      />

      {/* === STARFIELD === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-[url('/starfield.png')] bg-cover bg-center opacity-40 mix-blend-screen"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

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
      <div className="max-w-7xl mx-auto space-y-24 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-cyan-400 text-sm uppercase tracking-widest mb-3">
            المهارات التي أعمل بها
          </p>

          <h2 className="text-5xl md:text-6xl font-bold text-white drop-shadow-[0_0_25px_rgba(56,189,248,0.6)]">
            مهاراتــي <span className="text-cyan-400">التقنية</span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.9 }}
            className="mt-5 mx-auto h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
          />

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            مجموعة من التقنيات والأدوات التي أتقنها لبناء واجهات حديثة،  
            تفاعلية، سريعة، ومليئة بالحركة والاحترافية.
          </p>
        </motion.div>

        {/* Skill Categories */}
        {skillCategories.map((cat, index) => (
          <div key={cat.category}>

            {/* Category Header */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-10"
            >
              <motion.span
                animate={{ rotate: [0, 12, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-4xl"
              >
                {cat.icon}
              </motion.span>

              <h3 className="text-2xl font-bold text-white drop-shadow">
                {cat.category}
              </h3>

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1 }}
                className="flex-1 h-px bg-cyan-500/20 ml-2"
              />
            </motion.div>

            {/* Skill Cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {cat.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={cardVariants}
                  whileHover={{
                    scale: 1.12,
                    rotate: 1,
                    boxShadow: "0 0 40px rgba(6,182,212,0.5)",
                    borderColor: "rgba(34,211,238,0.7)",
                  }}
                  className="relative bg-slate-800/60 border border-slate-700 rounded-2xl p-7 text-center group overflow-hidden transition-all duration-300 backdrop-blur-xl"
                >
                  {/* Shine Effect */}
                  <motion.div
                    initial={{ x: "-160%" }}
                    whileHover={{ x: "160%" }}
                    transition={{ duration: 1.1 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                  />

                  {/* Floating Icon */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-5xl mb-4"
                  >
                    {skill.icon}
                  </motion.div>

                  <p className="text-white font-semibold text-lg mb-4">
                    {skill.name}
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="bg-cyan-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.4, delay: 0.2 }}
                      viewport={{ once: true }}
                    />
                  </div>

                  <p className="text-cyan-400 text-xs mt-3">{skill.level}%</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default Skills;


