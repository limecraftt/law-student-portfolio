import React from 'react';
import { Scale, BookOpen, Users, Award } from 'lucide-react';

const AboutSection = () => {
  const highlights = [
    {
      icon: <Scale className="text-yellow-500" size={28} />,
      title: "Legal Expertise",
      description: "Developing comprehensive understanding of legal principles and their practical applications"
    },
    {
      icon: <BookOpen className="text-yellow-500" size={28} />,
      title: "Academic Excellence",
      description: "Committed to continuous learning and maintaining high academic standards"
    },
    {
      icon: <Users className="text-yellow-500" size={28} />,
      title: "Community Focus",
      description: "Passionate about using legal knowledge to serve and uplift the community"
    },
    {
      icon: <Award className="text-yellow-500" size={28} />,
      title: "Professional Growth",
      description: "Actively seeking opportunities to gain practical experience and develop professional skills"
    }
  ];

  return (
    <section className="py-12 bg-white" id="about">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            About Me
          </h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto"></div>
        </div>

        <div className="mb-10">
          <p className="text-base text-slate-600 leading-relaxed mb-4">
            As a dedicated law student at the University of Embu, I am passionate about understanding the intricate dynamics of legal systems and their impact on society. My academic journey has equipped me with a solid foundation in legal principles, critical thinking, and analytical skills.
          </p>
          <p className="text-base text-slate-600 leading-relaxed mb-4">
            I believe in the power of law to create positive change and am committed to pursuing excellence in legal practice. Through my studies, I have developed a keen interest in various areas of law, always seeking to expand my knowledge and practical skills.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            My goal is to become a skilled legal professional who not only understands the law but also applies it with integrity, compassion, and a commitment to justice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {highlights.map((item, index) => (
            <div key={index} className="bg-slate-50 p-6 rounded-2xl hover:shadow-xl transition-shadow duration-300">
              <div className="bg-yellow-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2.5">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;