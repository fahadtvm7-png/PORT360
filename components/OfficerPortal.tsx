
import React, { useState } from 'react';
import { Applicant, ApplicantStatus } from '../types';

interface OfficerPortalProps {
  applications: Applicant[];
  onUpdateStatus: (id: string, status: ApplicantStatus) => void;
}

const OfficerPortal: React.FC<OfficerPortalProps> = ({ applications, onUpdateStatus }) => {
  const [authed, setAuthed] = useState(false);
  const [officeName, setOfficeName] = useState('');
  const [passcode, setPasscode] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (officeName && passcode) setAuthed(true);
  };

  const filteredApps = applications.filter(app => filterStatus === 'ALL' || app.status === filterStatus);

  if (!authed) {
    return (
      <div className="max-w-md mx-auto py-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white rounded-[3.5rem] p-16 shadow-[0_50px_100px_-20px_rgba(0,51,102,0.1)] border border-slate-100">
          <div className="text-center mb-12">
            <div className="w-24 h-24 bg-[#003366] rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.355r-.015.015V21a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14l6.159-2.122a12.078 12.078 0 01.665 6.479A11.952 11.952 0 0012 21.355z" /></svg>
            </div>
            <h2 className="text-4xl font-black text-[#003366] tracking-tighter uppercase italic">Officer Command</h2>
            <p className="text-slate-400 font-black text-[9px] uppercase tracking-[0.4em] mt-3">Established Encrypted Node</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Unit Identity</label>
              <input 
                type="text" 
                required
                placeholder="e.g. VIZ-OPS-MAIN"
                className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-[#003366]/5 font-bold outline-none"
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Command Key</label>
              <input 
                type="password" 
                required
                placeholder="••••••••"
                className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-[#003366]/5 font-bold outline-none"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
              />
            </div>
            <button className="w-full py-6 bg-[#003366] text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-[#003366]/20 hover:bg-[#00AEEF] transition-all active:scale-95 text-xs">
              Establish Command Session
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10">
        <div>
          <div className="flex items-center gap-3 text-[#7AC943] font-black uppercase tracking-[0.4em] text-[9px] mb-4">
            <span className="w-2.5 h-2.5 bg-[#7AC943] rounded-full animate-pulse shadow-[0_0_10px_#7AC943]"></span>
            Live Personnel Registry Cloud
          </div>
          <h2 className="text-7xl font-black text-[#003366] tracking-tighter uppercase italic leading-[0.9]">{officeName} Console</h2>
          <p className="text-slate-400 font-bold text-xl mt-4 tracking-tight">Active Scrutiny Pipeline: Monitoring globally synchronized applications.</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          {['ALL', 'PENDING', 'AUTHORIZED', 'REJECTED'].map((s) => (
            <button 
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all border ${filterStatus === s ? 'bg-[#003366] text-white border-[#003366] shadow-xl' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {filteredApps.length === 0 ? (
          <div className="p-32 bg-slate-50 rounded-[4rem] border-4 border-dashed border-slate-200 text-center">
             <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-10 flex items-center justify-center text-slate-400">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
             </div>
             <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">No entries detected in current synchronization node.</p>
          </div>
        ) : (
          filteredApps.map((app) => (
            <div key={app.id} className="bg-white rounded-[3.5rem] border border-slate-100 p-12 shadow-2xl shadow-slate-200/50 flex flex-col xl:flex-row items-center gap-12 group transition-all hover:border-[#003366]/20">
              <div className="flex-1 space-y-8 w-full">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-4xl font-black text-[#003366] tracking-tighter uppercase italic mb-1">{app.name}</h3>
                    <div className="flex items-center gap-4">
                       <span className="text-[10px] font-black text-[#00AEEF] uppercase tracking-widest">{app.appliedFor}</span>
                       <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                       <span className="text-[10px] font-mono text-slate-400 uppercase">SYNCD_{app.submissionDate?.slice(-8)}</span>
                    </div>
                  </div>
                  <div className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg ${app.status === ApplicantStatus.AUTHORIZED ? 'bg-[#7AC943] text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {app.status || 'PENDING'}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <span className="text-[9px] font-black uppercase text-slate-300 tracking-widest block mb-4">AI Credential Fit</span>
                      <div className="flex items-center gap-6">
                         <div className="text-4xl font-black text-[#003366] italic">{app.rating}%</div>
                         <div className="flex-1 h-3 bg-white rounded-full overflow-hidden border border-slate-100">
                            <div className="h-full bg-gradient-to-r from-[#00AEEF] to-[#7AC943] transition-all duration-1000" style={{ width: `${app.rating}%` }}></div>
                         </div>
                      </div>
                   </div>
                   <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <span className="text-[9px] font-black uppercase text-slate-300 tracking-widest block mb-4">Security Screening</span>
                      <div className={`flex items-center gap-4 text-xs font-black uppercase tracking-widest ${app.securityStatus === 'CLEAR' ? 'text-[#7AC943]' : 'text-[#ef4444]'}`}>
                         <div className={`w-3 h-3 rounded-full ${app.securityStatus === 'CLEAR' ? 'bg-[#7AC943]' : 'bg-[#ef4444] animate-pulse'}`}></div>
                         {app.securityStatus} IDENTITY VERIFIED
                      </div>
                   </div>
                </div>

                <div className="text-slate-500 font-bold text-sm leading-relaxed max-w-2xl bg-white p-6 rounded-3xl border border-slate-100 shadow-inner">
                   <span className="text-[9px] font-black uppercase text-[#00AEEF] tracking-widest block mb-2">Qualifications Extract</span>
                   {app.qualification}
                </div>
              </div>

              <div className="w-full xl:w-80 space-y-4">
                 <button onClick={() => onUpdateStatus(app.id, ApplicantStatus.AUTHORIZED)} className="w-full py-5 bg-[#7AC943] text-white font-black uppercase tracking-widest rounded-2xl hover:bg-[#003366] transition-all shadow-xl shadow-[#7AC943]/10 text-[10px] active:scale-95">
                    Authorize Entry
                 </button>
                 <button onClick={() => onUpdateStatus(app.id, ApplicantStatus.REJECTED)} className="w-full py-5 bg-white border border-slate-200 text-slate-400 font-black uppercase tracking-widest rounded-2xl hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all text-[10px] active:scale-95">
                    Decline Dossier
                 </button>
                 <button className="w-full py-5 bg-slate-900 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl hover:bg-[#00AEEF] transition-all text-[10px] active:scale-95">
                    View Forensic Data
                 </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OfficerPortal;
