import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ContactInfo from './components/ContactInfo';
import ContactForm from './components/ContactForm';

const App = () => {
  return (
    <div className="font-sans">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <ContactInfo />
      <ContactForm />
      
      {/* Footer */}
      <footer className="bg-slate-950 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400">
            © 2025 Jeff Keith Waweru. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;