import React from 'react';
import { BookOpen, Target, MapPin } from 'lucide-react';

const EducationSection = () => {
  const focusAreas = [
    "Constitutional Law",
    "Criminal Law",
    "Contract Law",
    "Legal Research",
    "Legal Writing",
    "Advocacy"
  ];

  return (
    <section className="py-12 bg-slate-50" id="education">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Education
          </h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto"></div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 max-w-4xl mx-auto">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-yellow-100 p-3 rounded-2xl flex-shrink-0">
              <BookOpen className="text-yellow-600" size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Bachelor of Laws (LL.B)
              </h3>
              <p className="text-lg text-yellow-600 font-semibold mb-3">
                University of Embu
              </p>
              <div className="flex flex-wrap gap-3 text-slate-600 mb-3">
                <div className="flex items-center gap-2">
                  <Target size={18} />
                  <span className="text-sm">Current Student</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  <span className="text-sm">Embu, Kenya</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <p className="text-slate-600 leading-relaxed mb-6 text-sm">
              Pursuing a comprehensive legal education that covers constitutional law, criminal law, contract law, tort law, and other essential areas of legal practice. Actively engaged in legal research, case studies, and practical legal writing, developing the skills necessary for effective legal practice and advocacy.
            </p>

            <div>
              <h4 className="text-lg font-bold text-slate-900 mb-3">
                Key Focus Areas:
              </h4>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area, index) => (
                  <span 
                    key={index}
                    className="bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-full text-sm font-medium border border-yellow-200"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;