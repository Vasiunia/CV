

interface ExperienceProps {
  jobs: {
    id: number;
    role: string;
    company: string;
    period: string;
    description: string[];
  }[];
}

const Experience = ({ jobs }: ExperienceProps) => {
  return (
    <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 space-y-12">
      {jobs.map((job) => (
        <div key={job.id} className="relative pl-8 group">
          {/* Timeline Dot */}
          <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-white dark:border-slate-900 bg-blue-600 dark:bg-blue-500 shadow-sm group-hover:scale-125 transition-transform duration-300"></span>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {job.role}
              <span className="text-blue-600 dark:text-blue-400">@ {job.company}</span>
            </h4>
            <span className="text-sm font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
              {job.period}
            </span>
          </div>

          <ul className="list-disc list-outside ml-4 space-y-2 text-slate-600 dark:text-slate-400 marker:text-blue-500">
            {job.description.map((point, index) => (
              <li key={index} className="pl-2">{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Experience;