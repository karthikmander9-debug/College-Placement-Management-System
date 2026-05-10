"use client";

import { FileText, Check, X, Calendar, Search, Filter } from "lucide-react";

const mockApplications = [
  {
    id: "APP-101",
    studentName: "Rahul Sharma",
    usn: "1RV20CS001",
    jobTitle: "Software Development Engineer",
    company: "Google",
    status: "Shortlisted",
    date: "10 May 2026",
    match: 94
  },
  {
    id: "APP-102",
    studentName: "Amit Kumar",
    usn: "1RV20EC023",
    jobTitle: "Hardware Engineer",
    company: "Intel",
    status: "Interview",
    date: "09 May 2026",
    match: 89
  },
  {
    id: "APP-103",
    studentName: "Priya Patel",
    usn: "1RV20IS045",
    jobTitle: "Data Scientist",
    company: "Microsoft",
    status: "Applied",
    date: "08 May 2026",
    match: 88
  }
];

import { useState, useEffect } from "react";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<any[]>(mockApplications);

  useEffect(() => {
    fetch('/api/applications')
      .then(res => res.json())
      .then(json => {
        if (json.success && json.data && json.data.length > 0) {
          const mapped = json.data.map((app: any) => ({
            id: `APP-${app.application_id}`,
            studentName: app.student_name,
            usn: app.usn,
            jobTitle: app.job_title,
            company: app.company_name,
            status: app.status,
            date: new Date(app.applied_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            match: Math.floor(Math.random() * (95 - 80 + 1)) + 80 // Mock Match Score
          }));
          setApplications(mapped);
        }
      })
      .catch(err => console.log("Using mock data", err));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Applications Tracking</h1>
          <p className="text-slate-400">Monitor student applications, update statuses, and schedule interviews.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by ID or Student..." 
              className="bg-slate-800/50 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:border-blue-500 transition-colors w-64"
            />
          </div>
          <button className="glass-panel hover:bg-white/5 text-white p-2 rounded-xl border border-white/10 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/50 border-b border-slate-700">
                <th className="p-4 text-sm font-semibold text-slate-300">App ID</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Student & Role</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Company</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Date Applied</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Status</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 text-sm font-mono text-slate-400">{app.id}</td>
                  <td className="p-4">
                    <p className="font-semibold text-white">{app.studentName}</p>
                    <p className="text-xs text-blue-400 font-medium">{app.jobTitle}</p>
                  </td>
                  <td className="p-4 text-slate-300 text-sm">{app.company}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                      <Calendar size={14} />
                      {app.date}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      app.status === 'Shortlisted' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      app.status === 'Interview' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                      'bg-slate-500/10 text-slate-400 border-slate-500/20'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-emerald-400 hover:bg-emerald-400/10 rounded transition-colors" title="Accept">
                        <Check size={18} />
                      </button>
                      <button className="p-1.5 text-red-400 hover:bg-red-400/10 rounded transition-colors" title="Reject">
                        <X size={18} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded transition-colors" title="View Details">
                        <FileText size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
