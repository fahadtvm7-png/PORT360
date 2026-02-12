
import React, { useState } from 'react';
import { VerifiedJob } from '../types';

interface JobBoardProps {
  jobs: VerifiedJob[];
  onScanClick: () => void;
  onApplyClick: (job: VerifiedJob) => void;
  onPreviewClick: (job: VerifiedJob) => void;
  onPostJob: (job: VerifiedJob) => void;
  isOfficer: boolean;
  portScope?: string | null;
  // Fix: Added isSyncing prop to resolve Type error in App.tsx
  isSyncing?: boolean;
}

const JobBoard: React.FC<JobBoardProps> = ({ 
  jobs, 
  onScanClick, 
  onApplyClick, 
  onPreviewClick, 
  onPostJob, 
  isOfficer, 
  portScope,
  isSyncing 
}) => {
  const [search, setSearch] = useState('');
  const [showPostModal, setShowPostModal] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', company: '', location: '', salary: '', description: '' });
  
  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmitJob = (e: React.FormEvent) => {
    e.preventDefault();
    const job: VerifiedJob = {
      ...newJob,
      id: `${(portScope || 'P360').toUpperCase().slice(0,3)}-${Math.floor(Math.random() * 1000)}-${Date.now().toString().slice(-1)}`,
      verified: true,
      portLocation: portScope || 'Vizhinjam', // Default to current scope
      qrCode: `P360-AUTH-NEW-${Math.random().toString(36).substr(2, 5).toUpperCase()}`
    };
    onPostJob(job);
    setShowPostModal(false);
    setNewJob({ title: '', company: '', location: '', salary: '', description: '' });
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-20 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00AEEF]/10 text-[#00AEEF] rounded-full font-black text-[9px] uppercase tracking-widest mb-2 border border-[#00AEEF]/20">
            {/* Added visual feedback for syncing state */}
            <span className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-amber-500 animate-ping' : 'bg-[#00AEEF] animate-pulse'}`}></span>
            {portScope ? `${portScope.toUpperCase()} REGISTRY` : 'GLOBAL REGISTRY FEED'}
          </div>
          <h2 className="text-7xl font-black tracking-[-0.04em] uppercase italic leading-[0.9] text-[#001A33]">
            Verified Registry
          </h2>
          <p className="text-slate-400 font-bold text-lg tracking-tight">
            {portScope ? `Authorized maritime opportunities specifically for ${portScope}.` : 'Institutional maritime opportunities, synchronized globally.'}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-50 p-2.5 rounded-[2.5rem] border border-slate-100 shadow-sm w-full lg:w-auto">
          <div className="flex-1 flex items-center px-6 min-w-[300px]">
             <svg className="w-5 h-5 text-slate-300 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
             <input 
               type="text"
               placeholder="Search registry by role..."
               className="py-4 bg-transparent focus:outline-none font-bold text-slate-700 w-full placeholder:text-slate-300 text-sm"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
          </div>
          {isOfficer ? (
            <button onClick={() => setShowPostModal(true)} className="bg-[#7AC943] text-white px-10 py-5 rounded-[1.8rem] font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-[#003366] transition-all shadow-xl active:scale-95">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
              Post Vacancy
            </button>
          ) : (
            <button onClick={onScanClick} className="bg-[#003366] text-white px-10 py-5 rounded-[1.8rem] font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-[#00AEEF] transition-all shadow-xl shadow-[#003366]/10 active:scale-95">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /></svg>
              Scan QR
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredJobs.length === 0 ? (
          <div className="col-span-full py-32 bg-slate-50 rounded-[4rem] text-center border-4 border-dashed border-slate-100">
             <p className="text-slate-300 font-black uppercase tracking-widest text-sm">No localized registry entries found.</p>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div key={job.id} className="group bg-white rounded-[3.5rem] border border-slate-100 p-10 flex flex-col transition-all hover:shadow-[0_40px_80px_-15px_rgba(0,51,102,0.12)] hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50/50 rounded-full blur-2xl translate-x-10 -translate-y-10"></div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-all shadow-sm">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-[#7AC943]/10 rounded-full border border-[#7AC943]/20">
                   <div className="w-1.5 h-1.5 bg-[#7AC943] rounded-full animate-pulse"></div>
                   <span className="text-[9px] font-black uppercase tracking-widest text-[#7AC943]">Authentic</span>
                </div>
              </div>

              <div className="flex-1 relative z-10">
                <h3 className="text-3xl font-black text-[#003366] tracking-tighter uppercase italic leading-tight mb-2">{job.title}</h3>
                <p className="text-[#00AEEF] font-black uppercase text-[10px] tracking-widest mb-10">{job.company}</p>
                
                <div className="space-y-5">
                  <div className="flex items-center gap-4 text-slate-400 font-bold text-xs uppercase tracking-widest">
                    <svg className="w-5 h-5 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                    <span className="text-slate-800 ml-auto">{job.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-3 mt-12 relative z-10">
                <button 
                  onClick={() => onApplyClick(job)}
                  className="w-full py-5 bg-[#003366] text-white font-black rounded-2xl hover:bg-[#00AEEF] transition-all shadow-xl shadow-[#003366]/10 uppercase tracking-widest text-[10px] active:scale-95"
                >
                  Apply for Entry
                </button>
                <button 
                    onClick={() => onPreviewClick(job)}
                    className="w-full py-5 bg-white border border-slate-200 text-[#003366] font-black rounded-2xl hover:bg-slate-50 transition-all text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95"
                  >
                    Registry Document
                </button>
              </div>
            </div>
          )
        )}
      </div>

      {showPostModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 glass-dark animate-in fade-in duration-300">
           <div className="bg-white rounded-[3.5rem] w-full max-w-2xl p-16 shadow-2xl relative">
              <button onClick={() => setShowPostModal(false)} className="absolute top-10 right-10 text-slate-300 hover:text-red-500">
                 <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <h2 className="text-5xl font-black text-[#003366] tracking-tighter uppercase italic mb-10">Post New Vacancy</h2>
              <form onSubmit={handleSubmitJob} className="space-y-8">
                 <div className="grid grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[9px] font-black uppercase text-slate-400 tracking-widest mb-3">Job Title</label>
                      <input type="text" required placeholder="Crane Operator" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#7AC943] outline-none font-bold" value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase text-slate-400 tracking-widest mb-3">Location</label>
                      <input type="text" required placeholder="Vizhinjam Terminal" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#7AC943] outline-none font-bold" value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} />
                    </div>
                 </div>
                 <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 tracking-widest mb-3">Salary Offering</label>
                    <input type="text" required placeholder="₹1,20,000 / mo" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#7AC943] outline-none font-bold" value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} />
                 </div>
                 <div>
                    <label className="block text-[9px] font-black uppercase text-slate-400 tracking-widest mb-3">Operational Description</label>
                    <textarea required placeholder="Outline mandatory safety certifications..." className="w-full h-32 p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#7AC943] outline-none font-bold resize-none" value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} />
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-[10px] text-slate-400 uppercase tracking-widest">
                    Automatic Registry Scope: {portScope || 'Vizhinjam'}
                 </div>
                 <button type="submit" className="w-full py-6 bg-[#7AC943] text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-[#7AC943]/20 hover:bg-[#003366] transition-all">Publish to Registry</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default JobBoard;
