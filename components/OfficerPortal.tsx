
import React, { useState, useEffect } from 'react';
import { Applicant, ApplicantStatus } from '../types';

interface OfficerPortalProps {
  applications: Applicant[];
  onUpdateStatus: (id: string, status: ApplicantStatus) => void;
  onNodeSync: (nodeId: string) => void;
  activeNodeId: string;
  onOfficerLogin: (officeAddress: string) => void;
}

const OfficerPortal: React.FC<OfficerPortalProps> = ({ applications, onUpdateStatus, onNodeSync, activeNodeId, onOfficerLogin }) => {
  const [loginStep, setLoginStep] = useState<'auth' | 'verify' | 'console'>('auth');
  const [officeAddress, setOfficeAddress] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [syncNodeInput, setSyncNodeInput] = useState(activeNodeId);
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (officeAddress && username && password) {
      if (syncNodeInput.trim() !== activeNodeId) {
        onNodeSync(syncNodeInput.trim());
      }
      onOfficerLogin(officeAddress);
      setLoginStep('verify');
    }
  };

  const setSuggestedHub = (name: string) => {
    setOfficeAddress(name);
  };

  useEffect(() => {
    if (loginStep === 'verify') {
      const interval = setInterval(() => {
        setVerificationProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setLoginStep('console'), 1000);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [loginStep]);

  const filteredApps = applications.filter(app => filterStatus === 'ALL' || app.status === filterStatus);

  if (loginStep === 'auth') {
    return (
      <div className="max-w-2xl mx-auto py-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white rounded-[4rem] p-16 shadow-[0_50px_100px_-20px_rgba(0,51,102,0.1)] border border-slate-100">
          <div className="text-center mb-16">
            <div className="w-24 h-24 bg-[#003366] rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.355r-.015.015V21a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14l6.159-2.122a12.078 12.078 0 01.665 6.479A11.952 11.952 0 0012 21.355z" /></svg>
            </div>
            <h2 className="text-5xl font-black text-[#003366] tracking-tighter uppercase italic">Recruiter Command</h2>
            <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.5em] mt-4">Authorized Personnel Only</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="grid grid-cols-1 gap-8">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Registry Node ID (Global Sync)</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. VIZHINJAM_CENTRAL"
                  className="w-full px-8 py-5 rounded-[2rem] bg-[#00AEEF]/5 border border-[#00AEEF]/10 focus:ring-4 focus:ring-[#00AEEF]/5 font-mono text-sm font-bold outline-none text-[#00AEEF]"
                  value={syncNodeInput}
                  onChange={(e) => setSyncNodeInput(e.target.value)}
                />
                <span className="text-[8px] font-bold text-slate-400 uppercase mt-2 block px-4 italic">IMPORTANT: Use the same Node ID on all phones to sync data.</span>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Office Address / Port Hub</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Vizhinjam Port, Mumbai Terminal"
                  className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-[#003366]/5 font-bold outline-none text-lg"
                  value={officeAddress}
                  onChange={(e) => setOfficeAddress(e.target.value)}
                />
                <div className="flex gap-2 mt-4 px-2">
                   <button type="button" onClick={() => setSuggestedHub('Vizhinjam')} className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 bg-slate-100 rounded-lg hover:bg-[#00AEEF] hover:text-white transition-all">#Vizhinjam</button>
                   <button type="button" onClick={() => setSuggestedHub('Mumbai')} className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 bg-slate-100 rounded-lg hover:bg-[#00AEEF] hover:text-white transition-all">#Mumbai</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Username</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Recruiter ID"
                    className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-[#003366]/5 font-bold outline-none"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Password</label>
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-[#003366]/5 font-bold outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <button className="w-full py-6 bg-[#003366] text-white font-black uppercase tracking-widest rounded-[2rem] shadow-2xl shadow-[#003366]/20 hover:bg-[#00AEEF] transition-all active:scale-95 text-xs">
              Establish Secure Session
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loginStep === 'verify') {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center space-y-12 animate-in fade-in duration-500">
        <div className="space-y-4">
           <h3 className="text-4xl font-black text-[#003366] uppercase tracking-tighter italic">Cloud Handshake in Progress</h3>
           <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Syncing with global Node: {syncNodeInput}</p>
        </div>

        <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100 overflow-hidden">
           <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Security Check</th>
                  <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Node Status</th>
                  <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 font-bold text-sm">
                {[
                  { name: 'Office Credentials', status: verificationProgress > 20 ? 'PASSED' : 'PENDING' },
                  { name: 'Global Data Handshake', status: verificationProgress > 50 ? 'ESTABLISHED' : 'PENDING' },
                  { name: 'Registry Synchronization', status: verificationProgress > 80 ? 'SYNCED' : 'PENDING' },
                  { name: 'Real-time Feed Connect', status: verificationProgress >= 100 ? 'ACTIVE' : 'PENDING' }
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="py-6 text-slate-700">{row.name}</td>
                    <td className={`py-6 ${row.status === 'PASSED' || row.status === 'VERIFIED' || row.status === 'ESTABLISHED' || row.status === 'ACTIVE' || row.status === 'SYNCED' ? 'text-[#7AC943]' : 'text-slate-300'}`}>
                      {row.status}
                    </td>
                    <td className="py-6">
                       <div className={`w-3 h-3 rounded-full ${row.status === 'PENDING' ? 'bg-slate-200' : 'bg-[#7AC943] shadow-[0_0_10px_#7AC943]'}`}></div>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>

        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-1">
           <div className="h-full bg-gradient-to-r from-[#00AEEF] to-[#7AC943] rounded-full transition-all duration-300" style={{ width: `${verificationProgress}%` }}></div>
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
            Cloud Registry Live: {activeNodeId}
          </div>
          <h2 className="text-7xl font-black text-[#003366] tracking-tighter uppercase italic leading-[0.9]">{officeAddress} Hub</h2>
          <p className="text-slate-400 font-bold text-xl mt-4 tracking-tight">Recruiter: {username} | Auto-syncing from Cloud Registry every 5s.</p>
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
             <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">Waiting for applicants from node {activeNodeId}...</p>
          </div>
        ) : (
          filteredApps.map((app) => (
            <div key={app.id} className="bg-white rounded-[3.5rem] border border-slate-100 p-12 shadow-2xl shadow-slate-200/50 flex flex-col xl:flex-row items-center gap-12 group transition-all hover:border-[#003366]/20 animate-in fade-in duration-500">
              <div className="flex-1 space-y-8 w-full">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-4xl font-black text-[#003366] tracking-tighter uppercase italic mb-1">{app.name}</h3>
                    <div className="flex items-center gap-4">
                       <span className="text-[10px] font-black text-[#00AEEF] uppercase tracking-widest">{app.appliedFor}</span>
                       <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                       <span className="text-[10px] font-mono text-slate-400 uppercase">LOCATION_{app.portLocation.toUpperCase()}</span>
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
                    View Phone: {app.phone}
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
