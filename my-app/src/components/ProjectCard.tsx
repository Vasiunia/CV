import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface ProjectProps {
  project: {
    id: number;
    title: string;
    description: string;
    tech: string[];
    link?: string;
    github?: string;
    imageUrl?: string;
  };
}

const ProjectCard = ({ project }: ProjectProps) => {
  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-slate-800/50 transition-all duration-300 hover:-translate-y-1">
      
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
        {project.imageUrl ? (
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 dark:bg-slate-800/50 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]">
                <span className="text-4xl mb-2 opacity-50">✨</span>
                <span className="text-sm font-medium">No Preview Available</span>
            </div>
        )}
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 dark:group-hover:bg-slate-900/30 transition-colors duration-300" />
      </div>

      {/* Content Section */}
      <div className="p-7 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          
          <div className="flex gap-3 ml-4">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-1" aria-label="View GitHub Repo">
                <FaGithub size={20} />
              </a>
            )}
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1" aria-label="View Live Project">
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3 text-sm leading-7">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="mt-auto flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span 
              key={t} 
              className="px-3 py-1 text-[13px] font-medium rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;