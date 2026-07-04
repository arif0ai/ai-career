"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Zap, Shield, FileCheck, Clock, type LucideIcon } from "lucide-react";
import { useRef, type MouseEvent } from "react";

const features = [
  {
    icon: Zap,
    title: "Lightning-Fast AI",
    desc: "Get a fully tailored, professionally formatted PDF in seconds — not hours. Our AI processes every detail of your resume against the job requirements instantly.",
  },
  {
    icon: Shield,
    title: "Privacy-First Design",
    desc: "Your resume data is processed only for the current session. No permanent storage, no data selling. Your career information stays under your control.",
  },
  {
    icon: FileCheck,
    title: "ATS-Optimized Output",
    desc: "Generated documents are formatted to pass Applicant Tracking Systems. Keywords, structure, and layout are all optimized for maximum visibility.",
  },
  {
    icon: Clock,
    title: "Apply to More, Faster",
    desc: "Stop spending hours rewriting each application. Generate a custom-tailored PDF for every role you pursue, multiplying your reach effortlessly.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function TiltCard({ icon: Icon, title, desc }: { icon: LucideIcon; title: string; desc: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(x, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(y, [-0.5, 0.5], [0, 100]);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={itemVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="glass-panel neon-border p-6 flex gap-4 items-start cursor-default"
    >
      {/* Glare overlay */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) =>
              `radial-gradient(circle at ${gx}% ${gy}%, rgba(14,165,233,0.08) 0%, transparent 60%)`
          ),
        }}
      />
      <div
        className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0ea5e9]/20 to-[#06b6d4]/10 flex items-center justify-center border border-[#0ea5e9]/20 flex-shrink-0 mt-0.5"
        style={{ transform: "translateZ(30px)" }}
      >
        <Icon className="w-5 h-5 text-[#0ea5e9]" />
      </div>
      <div style={{ transform: "translateZ(20px)" }}>
        <h3 className="font-semibold text-base mb-1.5">{title}</h3>
        <p className="text-sm text-[#7da0c4] leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

export default function WhyAiCareer() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl font-bold text-center mb-4"
          style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
        >
          Why <span className="gradient-text">AI CAREER</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-[#7da0c4] text-center mb-14 max-w-2xl mx-auto"
        >
          Built for professionals who value their time and want every
          application to make an impact.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {features.map((f, i) => (
            <TiltCard key={i} icon={f.icon} title={f.title} desc={f.desc} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}