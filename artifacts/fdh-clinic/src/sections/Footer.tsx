import React from "react";
import { FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa";
import logoPath from "@assets/fb_1782191393912.jpg";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img src={logoPath} alt="FDH Clinic Logo" className="h-12 w-12 rounded-xl object-cover" />
              <span className="font-bold text-2xl tracking-tight text-white">
                FDH Clinic
              </span>
            </a>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Premium healthcare services in Kathmandu. A modern private clinic dedicated to compassionate, professional medical care.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/fdhclinic" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-[#1877F2] hover:text-white transition-colors">
                <FaFacebook className="text-lg" />
              </a>
              <a href="https://youtube.com/@drkurtmd" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-[#FF0000] hover:text-white transition-colors">
                <FaYoutube className="text-lg" />
              </a>
              <a href="https://wa.me/9779847649625" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-[#25D366] hover:text-white transition-colors">
                <FaWhatsapp className="text-lg" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Medical Services</a></li>
              <li><a href="#booking" className="hover:text-primary transition-colors">Book Appointment</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Information</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              <li>General Consultation</li>
              <li>Family Healthcare</li>
              <li>Preventive Care</li>
              <li>Health Checkups</li>
              <li>Patient Support</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-400">
              <li>FDH Clinic, Kathmandu 44600, Nepal</li>
              <li>+977 9847649625</li>
              <li>fdhclinic@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} FDH Clinic. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
