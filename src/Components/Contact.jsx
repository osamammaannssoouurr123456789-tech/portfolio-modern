import { motion } from "framer-motion";
import { contactData } from "../data.js";

const fade = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const card = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1 },
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-40 bg-slate-950 border-t border-slate-800 overflow-hidden"
    >

      {/* === GALAXY NEBULA (مثل الهيرو) === */}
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

      {/* === STARFIELD + SHOOTING STARS === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Static starfield */}
        <motion.div
          className="absolute inset-0 bg-[url('/starfield.png')] bg-cover bg-center opacity-40 mix-blend-screen"
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Floating stars */}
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

        {/* Shooting stars */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[2px] w-[120px] bg-gradient-to-r from-transparent to-cyan-400/80 rounded-full"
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
      <div className="relative mx-auto max-w-6xl px-4">

        {/* Title */}
        <motion.h2
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-bold text-center mb-6 bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.7)]"
        >
          تواصل معي
        </motion.h2>

        <motion.p
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="text-slate-300 text-center max-w-2xl mx-auto mb-20 text-lg leading-relaxed"
        >
          جاهز للتعاون في مشاريع احترافية، تطوير أفكار جديدة، أو بناء تطبيقات
          متقدمة. تواصل معي ودعنا نبدأ العمل.
        </motion.p>

        {/* === GRID === */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* === CONTACT INFO CARD === */}
          <motion.div
            variants={card}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
            className="relative rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-xl p-10 shadow-xl overflow-hidden"
          >
            {/* Shine */}
            <motion.div
              initial={{ x: "-150%" }}
              whileHover={{ x: "150%" }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
            />

            <h3 className="text-3xl font-semibold mb-8 text-sky-300 drop-shadow">
              معلومات التواصل
            </h3>

            <ul className="space-y-6 text-slate-300 text-lg">
              {[
                { label: "البريد:", value: contactData.email, link: `mailto:${contactData.email}` },
                { label: "الموقع:", value: contactData.location },
                { label: "GitHub:", value: contactData.github, link: contactData.github },
                { label: "LinkedIn:", value: contactData.linkedin, link: contactData.linkedin },
              ].map((item, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4"
                >
                  <span className="h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
                  <span className="font-medium">{item.label}</span>

                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </motion.li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="mt-10 flex gap-4">
              {["github", "linkedin", "twitter", "facebook"].map((icon) => (
                <motion.a
                  key={icon}
                  href={contactData[icon]}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.25, rotate: 8 }}
                  whileTap={{ scale: 0.9 }}
                  className="h-12 w-12 rounded-xl bg-slate-900/60 border border-slate-700 flex items-center justify-center backdrop-blur hover:border-sky-400 transition-all"
                >
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}/${icon}-original.svg`}
                    className="h-6 w-6"
                    alt={icon}
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* === CONTACT FORM === */}
          <motion.div
            variants={card}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
            whileHover={{ scale: 1.03 }}
            className="relative rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-xl p-10 shadow-xl overflow-hidden"
          >
            {/* Shine */}
            <motion.div
              initial={{ x: "-150%" }}
              whileHover={{ x: "150%" }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
            />

            <h3 className="text-3xl font-semibold mb-8 text-sky-300 drop-shadow">
              أرسل رسالة
            </h3>

            <form className="space-y-6">
              {["الاسم", "البريد الإلكتروني"].map((placeholder, i) => (
                <motion.input
                  key={i}
                  type="text"
                  placeholder={placeholder}
                  whileFocus={{ scale: 1.02 }}
                  className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 focus:border-sky-400 outline-none transition"
                />
              ))}

              <motion.textarea
                placeholder="اكتب رسالتك..."
                rows="5"
                whileFocus={{ scale: 1.02 }}
                className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 focus:border-sky-400 outline-none transition"
              ></motion.textarea>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 rounded-xl bg-sky-400 text-slate-900 font-semibold hover:bg-sky-300 transition"
              >
                إرسال
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

