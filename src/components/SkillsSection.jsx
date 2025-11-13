import React from 'react';
import { BookOpen, Send, Scale, Users, Target, Award } from 'lucide-react';

const SkillsSection = () => {
  const skills = [
    {
      icon: <BookOpen size={28} />,
      name: "Legal Research",
      description: "Proficient in conducting thorough legal research using various resources and databases",
      proficiency: 85
    },
    {
      icon: <Send size={28} />,
      name: "Legal Writing",
      description: "Skilled in drafting legal documents, briefs, and memoranda with precision",
      proficiency: 80
    },
    {
      icon: <Scale size={28} />,
      name: "Legal Analysis",
      description: "Strong analytical abilities to interpret laws, statutes, and case precedents",
      proficiency: 85
    },
    {
      icon: <Users size={28} />,
      name: "Communication",
      description: "Excellent verbal and written communication skills for effective advocacy",
      proficiency: 90
    },
    {
      icon: <Target size={28} />,
      name: "Critical Thinking",
      description: "Advanced problem-solving and critical thinking abilities",
      proficiency: 85
    },
    {
      icon: <Award size={28} />,
      name: "Attention to Detail",
      description: "Meticulous attention to detail in legal work and documentation",
      proficiency: 88
    }
  ];

  return (
    <section className="py-12 bg-white" id="skills">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-4"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Developing a comprehensive skill set to excel in the legal profession
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="bg-slate-50 p-6 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-yellow-100 p-3 rounded-xl text-yellow-600 flex-shrink-0">
                  {skill.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-1.5">
                    {skill.name}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 font-medium">Proficiency</span>
                  <span className="text-yellow-600 font-bold">{skill.proficiency}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.proficiency}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;