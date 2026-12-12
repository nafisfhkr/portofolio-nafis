import { Briefcase, GraduationCap, Code2, Calendar, CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/messages/id";

export default function Resume({ copy }: { copy: Dictionary["resume"] }) {

  return (
    <section className="bg-[#fffefa] py-24 px-6 lg:px-20 text-[#20231f] border-t border-[#e8e6df]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          
          {/* Kolom 1: Experience */}
          <div className="space-y-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-[#f3f1eb] rounded-xl border border-[#e5e3dc]">
                <Briefcase size={22} className="text-gray-400" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tighter">{copy.experienceTitle}</h2>
            </div>
            <div className="space-y-10 border-l border-[#deddd5] pl-6">
              {copy.experience.map((exp, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-[#a8aa9f] group-hover:bg-[#566653] transition-colors duration-500" />
                  <div className="flex items-center gap-2 text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">
                    <Calendar size={12} /> {exp.period}
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-[#566653] transition-colors leading-snug">{exp.title}</h3>
                  <p className="text-[11px] text-gray-500 mb-2 uppercase tracking-tighter font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom 2: Education */}
          <div className="space-y-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-[#f3f1eb] rounded-xl border border-[#e5e3dc]">
                <GraduationCap size={22} className="text-gray-400" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tighter">{copy.educationTitle}</h2>
            </div>
            <div className="space-y-10 border-l border-[#deddd5] pl-6">
              {copy.education.map((edu, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-[#a8aa9f] group-hover:bg-[#566653] transition-colors duration-500" />
                  <div className="flex items-center gap-2 text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">
                    <Calendar size={12} /> {edu.period}
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-[#566653] transition-colors leading-snug">{edu.school}</h3>
                  <p className="text-[11px] text-gray-500 mb-2 uppercase tracking-tighter font-medium">{edu.degree}</p>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom 3: Skills */}
          <div className="space-y-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-[#f3f1eb] rounded-xl border border-[#e5e3dc]">
                <Code2 size={22} className="text-gray-400" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tighter">{copy.skillsTitle}</h2>
            </div>
            
            <div className="space-y-6">
              {copy.skillCategories.map((cat, i) => (
                <div key={i} className="bg-[#f8f7f2] border border-[#e8e6df] p-5 rounded-xl">
                  <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4">{cat.name}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-[#e3e1d9] text-[13px] font-semibold text-[#454941] hover:border-[#a8aa9f] transition-all">
                        <CheckCircle2 size={12} className="text-gray-400" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
