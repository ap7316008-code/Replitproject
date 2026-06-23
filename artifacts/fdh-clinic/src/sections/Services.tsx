import React from "react";
import { motion } from "framer-motion";
import { Activity, Stethoscope, HeartPulse, ShieldPlus, Brain, HeartHandshake, ArrowRight } from "lucide-react";

const services = [
  {
    icon: <Stethoscope className="w-8 h-8" />,
    title: "General Consultation",
    description: "Comprehensive medical evaluations and personalized treatment plans for acute and chronic conditions.",
  },
  {
    icon: <HeartPulse className="w-8 h-8" />,
    title: "Family Healthcare",
    description: "Holistic care for patients of all ages, from pediatric to geriatric healthcare needs.",
  },
  {
    icon: <Activity className="w-8 h-8" />,
    title: "Health Checkups",
    description: "Routine physical exams, lab tests, and screenings to monitor your overall well-being.",
  },
  {
    icon: <ShieldPlus className="w-8 h-8" />,
    title: "Preventive Care",
    description: "Proactive health management, vaccinations, and lifestyle counseling to prevent illness.",
  },
  {
    icon: <Brain className="w-8 h-8" />,
    title: "Medical Advice",
    description: "Expert second opinions and detailed guidance on complex medical conditions.",
  },
  {
    icon: <HeartHandshake className="w-8 h-8" />,
    title: "Patient Support",
    description: "Ongoing support, chronic disease management, and coordinated care with specialists.",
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            Clinical Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Comprehensive Care for <br />Your Well-being
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We offer a wide range of medical services designed to meet the unique health needs of you and your family, all delivered with precision and empathy.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-8 rounded-3xl bg-card border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 backdrop-blur-sm relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-card-foreground mb-4">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {service.description}
              </p>
              
              <a href="#contact" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Learn More <ArrowRight size={18} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
