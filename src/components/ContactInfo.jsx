import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const ContactInfo = () => {
  const contactInfo = [
    {
      icon: <Mail size={22} />,
      label: "Email",
      value: "your.email@example.com",
      href: "mailto:your.email@example.com"
    },
    {
      icon: <Phone size={22} />,
      label: "Phone",
      value: "+254 XXX XXX XXX",
      href: "tel:+254XXXXXXXXX"
    },
    {
      icon: <MapPin size={22} />,
      label: "Location",
      value: "Embu, Kenya"
    }
  ];

  return (
    <section className="py-10 bg-white" id="contact">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Get in Touch
          </h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-4"></div>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just to connect
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <h3 className="text-lg font-bold text-slate-900 mb-5 text-center">
            Contact Information
          </h3>
          
          <div className="space-y-3 mb-5">
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.href || '#'}
                className={`flex items-center gap-4 bg-slate-50 p-4 rounded-xl hover:bg-slate-100 border border-slate-200 transition-all duration-300 ${!item.href && 'cursor-default'}`}
              >
                <div className="bg-yellow-500 p-2.5 rounded-lg text-slate-900 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-slate-500 text-sm mb-0.5">{item.label}</p>
                  <p className="text-slate-900 font-semibold">{item.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <h4 className="text-lg font-bold text-slate-900 mb-3">Connect</h4>
            <div className="flex gap-3 justify-center">
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-100 hover:bg-yellow-500 hover:text-slate-900 text-slate-700 p-3 rounded-lg transition-all duration-300 border border-slate-200"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="https://github.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-100 hover:bg-yellow-500 hover:text-slate-900 text-slate-700 p-3 rounded-lg transition-all duration-300 border border-slate-200"
              >
                <Github size={22} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;