import React from 'react';
import { Mail, ChevronDown } from 'lucide-react';
import profileImage from '../assets/profile.jpg'; // Import your image

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-16 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(234,179,8,0.1),transparent_50%)]"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Profile Image */}
        <div className="mb-6 inline-block">
          <div className="w-40 h-40 rounded-full border-4 border-yellow-500 overflow-hidden mx-auto shadow-2xl shadow-yellow-500/20">
            <img 
              src={profileImage} 
              alt="Your Name" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
          Jeff Waweru
        </h1>
        
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-16 bg-yellow-500"></div>
          <h2 className="text-xl md:text-2xl font-semibold text-yellow-500">
            Law Student
          </h2>
          <div className="h-px w-16 bg-yellow-500"></div>
        </div>

        <p className="text-lg text-slate-300 mb-4">
          University of Embu
        </p>

        <p className="text-base text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          Dedicated law student passionate about justice, advocacy, and making a positive impact through legal practice.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#contact"
            className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold px-7 py-3 rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-yellow-500/50"
          >
            <Mail size={20} />
            Get in Touch
          </a>
          <button className="bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white font-semibold px-7 py-3 rounded-full transition-all duration-300">
            View Resume
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 animate-bounce">
          <ChevronDown className="text-yellow-500 mx-auto" size={28} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;