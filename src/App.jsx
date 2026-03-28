import React from 'react';
import { motion } from 'framer-motion';

// Icons
const GithubIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>;
const ExternalIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>;

const Portfolio = () => {
  const projects = [
    {
      title: "Weather Dashboard",
      desc: "Real-time data visualization with dynamic glassmorphism UI.",
      tech: ["React", "API", "Tailwind"],
      color: "from-emerald-500 to-teal-600",
      sourceCode: "https://github.com/shuvamcodes/Weather-Dashboard", 
      liveDemo: "https://portfolio-2026-c9eq.vercel.app/" 
    },
    {
      title: "Portfolio 2026",
      desc: "High-performance frontend with motion design and optimized assets.",
      tech: ["React", "Framer", "Tailwind"],
      color: "from-blue-500 to-indigo-600",
      sourceCode: "https://github.com/shuvamcodes/Portfolio-2026", 
      liveDemo: "https://portfolio-2026-hazel-seven.vercel.app/" 
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen font-sans text-slate-200 selection:bg-emerald-500/30 scroll-smooth overflow-x-hidden">
      
      {/* --- BACKGROUND AMBIANCE --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-emerald-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full" />
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex flex-col">
             <span className="font-black text-xl tracking-[0.2em] text-white uppercase leading-none">Shuvam</span>
             <span className="text-[10px] font-bold text-emerald-500 tracking-[0.4em] uppercase mt-1">De Sarkar</span>
          </div>
          <div className="flex gap-10 items-center">
            <a href="#projects" className="hidden md:block text-[10px] font-black text-slate-400 hover:text-white transition uppercase tracking-[0.3em]">Projects</a>
            <a href="#contact" className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-emerald-500 hover:text-white transition-all active:scale-95">
              Message
            </a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION (LIKE PART REMOVED) --- */}
      <header className="relative pt-64 pb-48 px-8 text-center max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-[10vw] md:text-[7vw] font-black text-white mb-8 tracking-tighter leading-[0.85] uppercase">
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
              Interfaces.
            </span>
          </h1>
          <div className="h-1 w-24 bg-emerald-500 mx-auto mb-10 rounded-full" />
          <p className="text-slate-500 text-lg md:text-xl font-bold max-w-2xl mx-auto uppercase tracking-tight">
            Final Year Student specializing in React, Python, and Technical Optimization.
          </p>
        </motion.div>
      </header>

      {/* --- PROJECTS BENTO GRID --- */}
      <section id="projects" className="py-20 px-8 max-w-7xl mx-auto">
        <h2 className="text-[10px] font-black text-emerald-500 mb-16 uppercase tracking-[0.6em] text-center">Selected Case Studies</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="group bg-white/[0.02] border border-white/5 p-12 rounded-[4rem] relative overflow-hidden transition-all hover:bg-white/[0.04]">
              <div className={`absolute -right-16 -top-16 w-64 h-64 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 blur-[60px] transition-all duration-700`} />
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map(t => (
                  <span key={t} className="px-4 py-1.5 bg-black rounded-xl text-[10px] font-black text-slate-500 border border-white/5 uppercase tracking-tighter">{t}</span>
                ))}
              </div>
              <h3 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter leading-tight">{project.title}</h3>
              <p className="text-slate-400 text-lg mb-12 font-medium">{project.desc}</p>
              
              <div className="flex gap-10">
                <a href={project.sourceCode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[10px] font-black text-white hover:text-emerald-400 transition-all uppercase tracking-widest"><GithubIcon /> GitHub</a>
                <a href={project.liveDemo} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[10px] font-black text-white hover:text-emerald-400 transition-all uppercase tracking-widest"><ExternalIcon /> Live Demo</a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- CONTACT FORM --- */}
      <section id="contact" className="py-40 px-8 max-w-5xl mx-auto text-center">
        <div className="bg-gradient-to-b from-white/[0.03] to-transparent border-t border-x border-white/10 p-16 md:p-24 rounded-[5rem]">
          <h2 className="text-6xl font-black text-white mb-8 uppercase tracking-tighter">Start a Project.</h2>
          <p className="text-slate-500 font-bold mb-12 uppercase tracking-widest text-sm italic">Connect for collaborations or technical inquiries.</p>
          
          <form action="https://api.web3forms.com/submit" method="POST" className="max-w-xl mx-auto space-y-4">
            <input type="hidden" name="access_key" value="7c62d97b-dec5-4a55-ba35-6bd171c90d5d" />
            <div className="grid md:grid-cols-2 gap-4">
               <input type="text" name="name" placeholder="NAME" required className="w-full bg-black border border-white/10 p-6 rounded-3xl text-[10px] font-black text-white uppercase tracking-widest focus:border-emerald-500 transition-all outline-none" />
               <input type="email" name="email" placeholder="EMAIL" required className="w-full bg-black border border-white/10 p-6 rounded-3xl text-[10px] font-black text-white uppercase tracking-widest focus:border-emerald-500 transition-all outline-none" />
            </div>
            <textarea name="message" rows="4" placeholder="MESSAGE" required className="w-full bg-black border border-white/10 p-6 rounded-3xl text-[10px] font-black text-white uppercase tracking-widest focus:border-emerald-500 transition-all outline-none resize-none"></textarea>
            <button type="submit" className="w-full bg-emerald-500 text-black font-black py-6 rounded-3xl uppercase tracking-[0.4em] text-[11px] hover:bg-white transition-all transform active:scale-95 shadow-2xl shadow-emerald-500/20">
              Send Transmission
            </button>
          </form>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 text-center text-slate-700 text-[10px] font-black uppercase tracking-[0.5em]">
        Shuvam De Sarkar • Semester 06 • Class of 2027
      </footer>
    </div>
  );
};

export default Portfolio;