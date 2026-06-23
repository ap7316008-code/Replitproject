import React from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Award, Star, ThumbsUp, Shield } from "lucide-react";

const features = [
  {
    icon: <Award />,
    title: "Experienced Care",
    description: "Our doctors bring decades of clinical expertise.",
  },
  {
    icon: <ThumbsUp />,
    title: "Patient-Centered",
    description: "Every decision is made with your best interest in mind.",
  },
  {
    icon: <Star />,
    title: "Quality Treatment",
    description: "We use evidence-based protocols for optimal outcomes.",
  },
  {
    icon: <MapPin />,
    title: "Convenient Location",
    description: "Centrally located in Kathmandu with easy access.",
  },
  {
    icon: <Shield />,
    title: "Trusted Healthcare",
    description: "A strong reputation built on successful recoveries.",
  },
  {
    icon: <Clock />,
    title: "Timely Service",
    description: "Minimal waiting times with organized scheduling.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-slate-900 text-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Why Choose FDH Clinic
          </h2>
          <p className="text-slate-400 text-lg">
            We stand out by providing an environment where medical excellence meets genuine empathy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
