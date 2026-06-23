import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Stethoscope, Microscope } from "lucide-react";

const indicators = [
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Professional Service",
    description: "Highest standards of medical ethics and professional conduct.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Patient-Focused Care",
    description: "Your comfort, dignity, and recovery are our primary focus.",
  },
  {
    icon: <Stethoscope className="w-8 h-8" />,
    title: "Experienced Support",
    description: "Highly qualified medical staff with years of clinical experience.",
  },
  {
    icon: <Microscope className="w-8 h-8" />,
    title: "Modern Approach",
    description: "Utilizing modern facilities and evidence-based medicine.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function TrustIndicators() {
  return (
    <section className="py-20 bg-background relative z-20 -mt-10">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {indicators.map((indicator, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card hover:bg-card/80 transition-colors p-8 rounded-3xl border border-border shadow-sm hover:shadow-md group relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full transition-transform group-hover:scale-150 duration-500 ease-out" />
              
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 relative z-10">
                {indicator.icon}
              </div>
              
              <h3 className="text-xl font-bold text-card-foreground mb-3 relative z-10">
                {indicator.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed relative z-10">
                {indicator.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
