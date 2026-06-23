import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              About FDH Clinic
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              A Higher Standard of <br />
              <span className="text-primary">Medical Excellence</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Located in the heart of Kathmandu, FDH Clinic is a premium healthcare facility dedicated to providing comprehensive, patient-centered medical services. We combine advanced medical knowledge with genuine compassion to ensure every patient feels heard, understood, and effectively treated.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <CheckCircle2 size={20} className="fill-accent text-background" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To deliver exceptional, personalized healthcare services that improve the quality of life for individuals and families in our community, fostering a culture of wellness and preventive care.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 size={20} className="fill-primary text-background" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the most trusted and respected private clinic in Kathmandu, recognized for clinical excellence, compassionate staff, and modern healthcare solutions.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-[2rem] transform rotate-3 scale-105 -z-10" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-background aspect-[4/3] md:aspect-square lg:aspect-[4/3]">
              <img 
                src="/images/gallery-1.png" 
                alt="Doctor consulting patient" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop";
                }}
              />
            </div>
            
            {/* Experience badge */}
            <div className="absolute -bottom-8 -left-8 md:-left-12 bg-background p-6 rounded-2xl shadow-xl border border-border max-w-[200px]">
              <p className="text-4xl font-bold text-primary mb-1">15+</p>
              <p className="text-sm font-medium text-muted-foreground leading-tight">Years of Healthcare Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
