"use client";

import { motion } from "framer-motion";
import { FileText, Upload, Download, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Paste Job Description",
    desc: "Copy and paste the full job posting you want to apply for. Our AI analyzes every requirement and keyword.",
  },
  {
    icon: Upload,
    title: "Upload Your Resume",
    desc: "Drag and drop your existing resume in PDF or TXT format. The system extracts your experience and skills automatically.",
  },
  {
    icon: Download,
    title: "Get Your Tailored PDF",
    desc: "Receive a professionally formatted document — a customized cover letter and resume tailored precisely to the role.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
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

const arrowVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function HowItWorks() {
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
          How It <span className="gradient-text">Works</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-[#7da0c4] text-center mb-14 max-w-2xl mx-auto"
        >
          Three simple steps to transform your job application into a
          precision-targeted, professional document.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col md:flex-row items-stretch gap-6 md:gap-0"
        >
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex items-center gap-6 md:gap-0 flex-1">
                <motion.div
                  variants={itemVariants}
                  className="flex-1 glass-panel neon-border p-6 text-center flex flex-col items-center gap-4"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0ea5e9]/20 to-[#06b6d4]/10 flex items-center justify-center border border-[#0ea5e9]/20">
                    <Icon className="w-7 h-7 text-[#0ea5e9]" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-bold text-[#0ea5e9] bg-[#0ea5e9]/10 px-2 py-0.5 rounded-full"
                      style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg">{step.title}</h3>
                  <p className="text-sm text-[#7da0c4] leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>

                {/* Arrow connector (not after last item) */}
                {i < steps.length - 1 && (
                  <motion.div
                    variants={arrowVariants}
                    className="hidden md:flex items-center justify-center w-10 flex-shrink-0 -mx-2 relative z-10"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0ea5e9]/30 to-[#06b6d4]/20 border border-[#0ea5e9]/30 flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-[#0ea5e9]" />
                    </div>
                  </motion.div>
                )}

                {/* Mobile arrow (vertical) */}
                {i < steps.length - 1 && (
                  <div className="flex md:hidden justify-center py-1">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-[#0ea5e9]/30 to-[#06b6d4]/20 border border-[#0ea5e9]/30 flex items-center justify-center"
                    >
                      <ChevronRight className="w-3 h-3 text-[#0ea5e9] rotate-90" />
                    </motion.div>
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}