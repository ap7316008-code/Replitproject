import React from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Get in Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              We're Here for You
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Reach out to us for appointments, inquiries, or medical assistance. Our dedicated team is always ready to help.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">Location</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    FDH Clinic<br />
                    Kathmandu 44600, Nepal
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">Phone</h4>
                  <p className="text-muted-foreground leading-relaxed">+977 9847649625</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">Email</h4>
                  <p className="text-muted-foreground leading-relaxed">fdhclinic@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">Opening Hours</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Sunday - Friday: 8:00 AM - 8:00 PM<br />
                    Saturday: Emergency Only
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full h-12 px-6 gap-2" asChild>
                <a href="https://wa.me/9779847649625" target="_blank" rel="noreferrer">
                  <FaWhatsapp className="text-xl" /> WhatsApp Us
                </a>
              </Button>
              <div className="flex gap-2">
                <a href="https://www.facebook.com/fdhclinic" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-[#1877F2] hover:text-white transition-colors">
                  <FaFacebook className="text-xl" />
                </a>
                <a href="https://youtube.com/@drkurtmd" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-[#FF0000] hover:text-white transition-colors">
                  <FaYoutube className="text-xl" />
                </a>
              </div>
            </div>
          </div>

          <div className="h-[600px] w-full rounded-3xl overflow-hidden shadow-xl border border-border">
            {/* Embedded Google Map */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113032.64621396265!2d85.25065471415053!3d27.70894272635955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2044600%2C%20Nepal!5e0!3m2!1sen!2sus!4v1709123456789!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="FDH Clinic Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
