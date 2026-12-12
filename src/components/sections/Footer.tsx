'use client';

import { Github, Linkedin, Instagram, ArrowUp } from "lucide-react";
import Link from "next/link";
import type { Dictionary } from "@/messages/id";

export default function Footer({
  copy,
  nav,
}: {
  copy: Dictionary["footer"];
  nav: Dictionary["nav"];
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f3f1eb] text-[#20231f] py-16 px-6 lg:px-20 border-t border-[#e4e2da]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Kolom 1: Branding */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">
              M NAFIS <span className="font-serif italic font-normal text-[#777b70]">FAKHRUDIN</span>
            </h2>
            <p className="text-gray-500 max-w-sm font-light leading-relaxed">
              {copy.description}
            </p>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">{copy.navigationTitle}</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><button onClick={scrollToTop} className="hover:text-gray-400 transition-colors">{nav.home}</button></li>
              <li><Link href="#about" className="hover:text-gray-400 transition-colors">{nav.about}</Link></li>
              <li><Link href="#projects" className="hover:text-gray-400 transition-colors">{nav.projects}</Link></li>
              <li><Link href="#contact" className="hover:text-gray-400 transition-colors">{nav.contact}</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Socials */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">{copy.connectTitle}</h4>
            <div className="flex flex-wrap gap-4">
              <a href="https://github.com/nafisfhkr" target="_blank" className="p-3 bg-[#fffefa] border border-[#e0ded6] rounded-xl hover:bg-[#28352c] hover:text-white transition-all duration-300">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/m-nafis-fakhrudin-76a746377/" className="p-3 bg-[#fffefa] border border-[#e0ded6] rounded-xl hover:bg-[#28352c] hover:text-white transition-all duration-300">
                <Linkedin size={20} />
              </a>
              <a href="https://www.instagram.com/_nafisfakhru?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="p-3 bg-[#fffefa] border border-[#e0ded6] rounded-xl hover:bg-[#28352c] hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-[#deddd5] mb-8" />

        <div className="flex flex-col md:row items-center justify-between gap-6">
          <p className="text-[10px] font-medium text-gray-600 uppercase tracking-widest">
            © {currentYear} {copy.rights} {copy.builtWith} <span className="text-[#30342e]">Next.js</span> & <span className="text-[#30342e]">Tailwind</span>
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-[#73766e] hover:text-[#20231f] transition-colors"
          >
            {copy.backToTop}
            <div className="p-2 bg-[#fffefa] border border-[#e0ded6] rounded-full group-hover:bg-[#28352c] group-hover:text-white transition-all">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
