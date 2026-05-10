"use client";

import { Search, Mail, Phone, MapPin, GraduationCap, FileText, CheckCircle, Clock } from "lucide-react";

const mockStudents = [
  {
    id: 1,
    name: "Rahul Sharma",
    usn: "1RV20CS001",
    department: "Computer Science",
    cgpa: 9.2,
    skills: ["React", "Node.js", "MongoDB", "C++"],
    status: "Placed",
    company: "Google",
    image: "https://ui-avatars.com/api/?name=Rahul+Sharma&background=0D8ABC&color=fff"
  },
  {
    id: 2,
    name: "Priya Patel",
    usn: "1RV20IS045",
    department: "Information Science",
    cgpa: 8.8,
    skills: ["Python", "Machine Learning", "SQL"],
    status: "Looking",
    company: null,
    image: "https://ui-avatars.com/api/?name=Priya+Patel&background=8b5cf6&color=fff"
  },
  {
    id: 3,
    name: "Amit Kumar",
    usn: "1RV20EC023",
    department: "Electronics",
    cgpa: 8.5,
    skills: ["Verilog", "C", "IoT", "Embedded Systems"],
    status: "Interviewing",
    company: "Intel",
    image: "https://ui-avatars.com/api/?name=Amit+Kumar&background=10b981&color=fff"
  }
];

import { useState, useEffect, useRef } from "react";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>(mockStudents);
  const tableRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const exportToPDF = async () => {
    if (!tableRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(tableRef.current, { cacheBust: true, backgroundColor: '#0f172a' });
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('student_directory_report.pdf');
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    fetch('/api/students')
      .then(res => res.json())
      .then(json => {
        if (json.success && json.data && json.data.length > 0) {
          // Map DB schema to UI schema
          const mapped = json.data.map((s: any) => ({
            id: s.student_id,
            name: s.full_name,
            usn: s.usn,
            department: s.department,
            cgpa: s.cgpa,
            skills: s.skills ? s.skills.split(',').map((x: string) => x.trim()) : [],
            status: s.final_package ? "Placed" : "Looking",
            company: s.final_package ? "Hired" : null,
            image: `https://ui-avatars.com/api/?name=${encodeURIComponent(s.full_name)}&background=0D8ABC&color=fff`
          }));
          setStudents(mapped);
        }
      })
      .catch(err => console.log("Using mock data", err));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Student Directory</h1>
          <p className="text-slate-400">Manage student profiles, track placement status, and view skills.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, USN or skills..." 
              className="bg-slate-800/50 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:border-blue-500 transition-colors w-72"
            />
          </div>
          <button 
            onClick={exportToPDF}
            disabled={isExporting}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] disabled:opacity-50 flex items-center gap-2"
          >
            {isExporting ? "Exporting..." : "Export to PDF"}
          </button>
        </div>
      </div>

      <div ref={tableRef} className="glass-panel rounded-2xl overflow-hidden border border-white/10 p-2 bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/50 border-b border-slate-700">
                <th className="p-4 text-sm font-semibold text-slate-300">Student Info</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Academic Details</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Top Skills</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Placement Status</th>
                <th className="p-4 text-sm font-semibold text-slate-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={student.image} alt={student.name} className="w-10 h-10 rounded-full" />
                      <div>
                        <p className="font-semibold text-white">{student.name}</p>
                        <p className="text-xs text-slate-400">{student.usn}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-white">{student.department}</p>
                    <p className="text-xs text-blue-400 font-medium mt-1">CGPA: {student.cgpa}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                      {student.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                          {skill}
                        </span>
                      ))}
                      {student.skills.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700">
                          +{student.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {student.status === "Placed" && <CheckCircle size={14} className="text-emerald-400" />}
                      {student.status === "Looking" && <Search size={14} className="text-amber-400" />}
                      {student.status === "Interviewing" && <Clock size={14} className="text-blue-400" />}
                      
                      <div>
                        <p className={`text-sm font-medium ${
                          student.status === 'Placed' ? 'text-emerald-400' :
                          student.status === 'Looking' ? 'text-amber-400' : 'text-blue-400'
                        }`}>
                          {student.status}
                        </p>
                        {student.company && <p className="text-xs text-slate-500">at {student.company}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <FileText size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-800 flex items-center justify-between text-sm text-slate-400">
          <p>Showing 1 to 3 of 1,245 entries</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50">Prev</button>
            <button className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-500 transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
