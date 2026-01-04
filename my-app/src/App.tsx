import { cvData } from './data/cvData';
import { Mail, MapPin, Download, GraduationCap, Code2, Briefcase, User } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import ProjectCard from './components/ProjectCard';
import ThemeToggle from './components/ThemeToggle';
import Experience from './components/Experience';
import { motion } from 'framer-motion';

function App() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen relative selection:bg-blue-500/30 overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 bg-slate-50 dark:bg-[#0B1120] transition-colors duration-300"></div>
      <div className="bg-gradient-mesh fixed inset-0 -z-10" />
      
      <ThemeToggle />

      <main className="max-w-5xl mx-auto px-6 py-20 sm:py-28">
        
        {/* HERO SECTION */}
        <motion.header 
          variants={container}
          initial="hidden"
          animate="show"
          className="mb-24"
        >
          <motion.div variants={item} className="flex items-center gap-2 mb-6">
            <span className="h-px w-8 bg-blue-600 dark:bg-blue-400"></span>
            <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-sm">Resume</span>
          </motion.div>

          <motion.h1 variants={item} className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white">
            {cvData.personal.name}
          </motion.h1>
          
          <motion.h2 variants={item} className="text-2xl sm:text-3xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 mb-8 w-fit">
            {cvData.personal.role}
          </motion.h2>
          
          <motion.p variants={item} className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-10">
            {cvData.personal.bio}
          </motion.p>
          
          <motion.div variants={item} className="flex flex-wrap gap-4 items-center">
             {/* Print/Download Button */}
            <button 
              onClick={() => window.print()}
              className="px-6 py-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:translate-y-[-2px] transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Download size={20} />
              Download CV
            </button>
            
            <div className="flex gap-3 px-4 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur border border-slate-200 dark:border-slate-700">
              <a href={cvData.personal.contact.github} className="social-icon-btn"><FaGithub size={22} /></a>
              <a href={cvData.personal.contact.linkedin} className="social-icon-btn"><FaLinkedin size={22} /></a>
              <a href={`mailto:${cvData.personal.contact.email}`} className="social-icon-btn"><Mail size={22} /></a>
            </div>
          </motion.div>
          
          <motion.div variants={item} className="mt-8 flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
            <MapPin size={16} />
            {cvData.personal.contact.location}
          </motion.div>
        </motion.header>

        {/* 2-COLUMN LAYOUT FOR SKILLS & EDUCATION */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
            
            {/* SKILLS COLUMN */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="md:col-span-5"
            >
                <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white mb-6">
                    <Code2 className="text-blue-500" /> Technical Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                    {cvData.skills.map(skill => (
                        <span key={skill} className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300 text-sm font-medium shadow-sm hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-default">
                            {skill}
                        </span>
                    ))}
                </div>

                {/* EDUCATION BLOCK (Nested here for layout balance) */}
                <div className="mt-12">
                    <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white mb-6">
                        <GraduationCap className="text-blue-500" /> Education
                    </h3>
                    <div className="space-y-4">
                        {cvData.education.map(edu => (
                            <div key={edu.id} className="p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm">
                                <h4 className="font-bold text-slate-900 dark:text-white">{edu.school}</h4>
                                <p className="text-blue-600 dark:text-blue-400 text-sm">{edu.degree}</p>
                                <p className="text-slate-400 text-xs mt-1">{edu.period}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* EXPERIENCE COLUMN */}
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="md:col-span-7"
            >
                <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white mb-8">
                    <Briefcase className="text-blue-500" /> Experience
                </h3>
                <Experience jobs={cvData.experience} />
            </motion.div>
        </div>

        {/* PROJECTS SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <span className="text-blue-500">#</span> Featured Projects
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cvData.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </motion.section>

        <footer className="mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 text-sm">
            <p>Designed & Built by {cvData.personal.name}</p>
        </footer>

      </main>
    </div>
  );
}

export default App;