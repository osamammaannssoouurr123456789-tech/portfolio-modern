import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { heroData } from "../data.js";
import myimage from "../images/portfolio image.jpeg";
export default function Hero() {
  const canvasRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Cursor Spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  useEffect(() => {
    mx.set(mouse.x);
    my.set(mouse.y);
  }, [mouse.x, mouse.y, mx, my]);

  // Galaxy Particles + Shooting Stars + Mouse Interaction
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 200 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
    }));

    const shootingStars = Array.from({ length: 6 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.4,
      len: Math.random() * 80 + 60,
      speed: Math.random() * 6 + 4,
      angle: Math.PI / 4,
    }));

    let mousePos = { x: w / 2, y: h / 2 };

    const handleMove = (e) => {
      mousePos = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMove);

    function animate() {
      ctx.clearRect(0, 0, w, h);

      // Nebula Shader
      const gradient = ctx.createRadialGradient(
        w * 0.3,
        h * 0.3,
        0,
        w * 0.3,
        h * 0.3,
        w * 0.8
      );
      gradient.addColorStop(0, "rgba(129, 140, 248, 0.35)");
      gradient.addColorStop(0.4, "rgba(56, 189, 248, 0.18)");
      gradient.addColorStop(1, "rgba(15, 23, 42, 0.9)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // Particles
      particles.forEach((p) => {
        const dx = p.x - mousePos.x;
        const dy = p.y - mousePos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          p.x += (dx / dist) * force * 2;
          p.y += (dy / dist) * force * 2;
        }

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.fillStyle = "rgba(248,250,252,0.9)";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Shooting Stars
      shootingStars.forEach((s) => {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle);
        const grad = ctx.createLinearGradient(0, 0, -s.len, 0);
        grad.addColorStop(0, "rgba(248,250,252,0.9)");
        grad.addColorStop(1, "rgba(248,250,252,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(-s.len, -1.5, s.len, 3);
        ctx.restore();

        s.x += s.speed;
        s.y += s.speed * 0.4;

        if (s.x > w + 200 || s.y > h + 200) {
          s.x = Math.random() * -200;
          s.y = Math.random() * h * 0.4;
          s.speed = Math.random() * 6 + 4;
        }
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
      onMouseMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}
    >
      {/* Galaxy Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Cursor Spotlight */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl mix-blend-screen"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      />

      {/* Black Hole */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,_#020617_0,_#0f172a_40%,_#020617_70%)] opacity-70"
        animate={{ scale: [1, 1.05, 1], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      {/* Nebula Blobs */}
      <motion.div
        className="absolute w-[900px] h-[900px] bg-purple-600/25 blur-[160px] rounded-full -top-40 -left-40"
        animate={{ x: [0, 40, -40, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[700px] h-[700px] bg-cyan-500/25 blur-[160px] rounded-full top-40 -right-40"
        animate={{ x: [0, -40, 40, 0], y: [0, 30, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-20 items-center z-10">

        {/* TEXT */}
        <div>
          <motion.p
            className="text-sm uppercase tracking-[0.3em] text-slate-400 mb-3"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Full Stack Developer
          </motion.p>

          <motion.h1
            className="text-5xl md:text-6xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {heroData.name}
            <span className="block text-accent mt-2">{heroData.title}</span>
          </motion.h1>

          <motion.p
            className="text-slate-300 mb-8 max-w-xl text-lg"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {heroData.subtitle}
          </motion.p>

          {/* EXTRA INFO */}
          <motion.div
            className="grid grid-cols-3 gap-6 text-center mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4 }}
          >
            <div>
              <p className="text-3xl font-bold text-sky-400">4+</p>
              <p className="text-slate-400 text-sm">سنوات خبرة</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-sky-400">30+</p>
              <p className="text-slate-400 text-sm">مشروع منجز</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-sky-400">15+</p>
              <p className="text-slate-400 text-sm">عميل سعيد</p>
            </div>
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            {/* Neon Button */}
            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.15,
                boxShadow: "0 0 25px #38bdf8",
              }}
              className="px-6 py-3 rounded-full bg-sky-400 text-slate-950 text-sm font-semibold shadow-lg hover:bg-sky-300 transition relative overflow-hidden"
            >
              <span className="relative z-10">{heroData.ctaPrimary}</span>
              <span className="absolute inset-0 bg-white/20 blur-xl"></span>
            </motion.a>

            {/* Ripple Glass Button */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.1 }}
              className="px-6 py-3 rounded-full border border-slate-600 text-sm text-slate-200 hover:border-sky-400 hover:text-sky-400 transition relative overflow-hidden"
            >
              <span className="relative z-10">{heroData.ctaSecondary}</span>
              <motion.span
                className="absolute inset-0 bg-sky-400/10 blur-xl"
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.a>
          </motion.div>
        </div>

        {/* IMAGE SPHERE WITH MODERN ANIMATIONS */}
        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Orbit Rings */}
          <motion.div
            className="absolute w-[420px] h-[420px] rounded-full border border-cyan-300/25"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-[350px] h-[350px] rounded-full border border-sky-400/35"
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />

          {/* Glow Aura */}
          <motion.div
            className="absolute -inset-10 bg-sky-500/25 blur-3xl rounded-full"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          {/* Lens Shine */}
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            animate={{ opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              background:
                "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
              mixBlendMode: "screen",
            }}
          />

          {/* Border Sweep */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-transparent"
            animate={{
              boxShadow: [
                "0 0 0px rgba(56,189,248,0)",
                "0 0 25px rgba(56,189,248,0.6)",
                "0 0 0px rgba(56,189,248,0)",
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Your Image */}
          <motion.img
            src={myimage}
            alt="Me"
            className="
              relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover 
              border-4 border-slate-800 shadow-2xl
            "
            animate={{
              y: [0, -12, 0],
              rotate: [0, 1.5, -1.5, 0],
            }}
            transition={{ duration: 6, repeat: Infinity }}
            whileHover={{
              scale: 1.08,
              rotate: 2,
              boxShadow: "0 0 35px rgba(56,189,248,0.8)",
            }}
            style={{
              perspective: 800,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}





