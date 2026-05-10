"use client";

import { Search, MapPin, Building2, Wallet, Briefcase, GraduationCap, ChevronRight, BrainCircuit } from "lucide-react";

const mockJobs = [
  {
    id: 1,
    title: "Software Development Engineer (SDE-1)",
    company: "Google",
    location: "Bangalore / Remote",
    package: "₹25.0L - ₹32.0L",
    minCgpa: 8.5,
    type: "Full-time",
    matchScore: 94,
    tags: ["React", "Node.js", "System Design"],
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
  },
  {
    id: 2,
    title: "Data Scientist",
    company: "Microsoft",
    location: "Hyderabad",
    package: "₹22.0L - ₹28.0L",
    minCgpa: 8.0,
    type: "Full-time",
    matchScore: 88,
    tags: ["Python", "Machine Learning", "SQL"],
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
  },
  {
    id: 3,
    title: "Frontend Intern",
    company: "Amazon",
    location: "Remote",
    package: "₹60k / month",
    minCgpa: 7.5,
    type: "Internship",
    matchScore: 75,
    tags: ["HTML", "CSS", "JavaScript"],
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg"
  }
];

import { useState, useEffect } from "react";

export default function JobBoardPage() {
  const [jobs, setJobs] = useState<any[]>(mockJobs);

  useEffect(() => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(json => {
        if (json.success && json.data && json.data.length > 0) {
          const mapped = json.data.map((j: any) => ({
            id: j.job_id,
            title: j.title,
            company: j.company_name,
            location: "Remote/On-site", // Add location to DB if needed later
            package: `₹${j.salary_package}L`,
            minCgpa: j.min_cgpa,
            type: "Full-time",
            matchScore: Math.floor(Math.random() * (95 - 75 + 1)) + 75, // Simulated Match Score
            tags: j.required_skills ? j.required_skills.split(',').map((x: string) => x.trim()) : [],
            logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(j.company_name)}&background=8b5cf6&color=fff`
          }));
          setJobs(mapped);
        }
      })
      .catch(err => console.log("Using mock data", err));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Job Board</h1>
          <p className="text-slate-400">Discover and apply to top companies tailored for your skills.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search roles..." 
              className="bg-slate-800/50 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:border-blue-500 transition-colors w-64"
            />
          </div>
          <button className="glass-panel hover:bg-white/5 text-white px-4 py-2 rounded-xl border border-white/10 transition-colors flex items-center gap-2">
            Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="glass-panel p-6 rounded-2xl group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
            {/* AI Match Badge */}
            <div className="absolute top-0 right-0 bg-gradient-to-bl from-blue-600/20 to-transparent p-4 rounded-bl-3xl border-b border-l border-blue-500/20">
              <div className="flex items-center gap-1.5 text-blue-400 font-semibold text-sm">
                <BrainCircuit size={16} />
                {job.matchScore}% Match
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6 pt-2">
              <div className="w-12 h-12 rounded-xl bg-white p-2.5 shadow-md flex-shrink-0">
                <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">{job.title}</h3>
                <p className="text-slate-400 flex items-center gap-1 text-sm mt-1">
                  <Building2 size={14} /> {job.company}
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <MapPin size={16} className="text-slate-500" /> {job.location}
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <Wallet size={16} className="text-slate-500" /> {job.package}
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <Briefcase size={16} className="text-slate-500" /> {job.type}
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <GraduationCap size={16} className="text-slate-500" /> Min CGPA: {job.minCgpa}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {job.tags.map(tag => (
                <span key={tag} className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-300 border border-slate-700">
                  {tag}
                </span>
              ))}
            </div>

            <button className="w-full bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 font-medium py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              Apply Now
              <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
