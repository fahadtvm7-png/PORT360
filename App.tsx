
import React, { useState, useEffect, useRef } from 'react';
import { UserRole, Applicant, VerifiedJob, CloudNode } from './types';
import VerificationTool from './components/VerificationTool';
import ReportForm from './components/ReportForm';
import JobBoard from './components/JobBoard';
import Dashboard from './components/Dashboard';
import OfficerPortal from './components/OfficerPortal';
import ApplicationForm from './components/ApplicationForm';
import JobNotice from './components/JobNotice';
import PortLogo from './components/PortLogo';
import { DatabaseService } from './PersistenceService';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState<'verify' | 'jobs' | 'report' | 'dashboard' | 'officer_pool'>('jobs');
  const [applyingFor, setApplyingFor] = useState<VerifiedJob | null>(null);
  const [applications, setApplications] = useState<Applicant[]>([]);
  const [jobs, setJobs] = useState<VerifiedJob[]>([]);
  const [previewJob, setPreviewJob] = useState<VerifiedJob | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [activeNode, setActiveNode] = useState<CloudNode>(DatabaseService.getActiveNode());
  const [officeScope, setOfficeScope] = useState<string | null>(null);
  const [showNodeModal, setShowNodeModal] = useState(false);
  const [nodeInput, setNodeInput] = useState(activeNode.id);

  const syncIntervalRef = useRef<number | null>(null);

  const syncDatabase = async (filter?: string, silent = false) => {
    if (!silent) setIsSyncing(true);
    try {
      const [fetchedJobs, fetchedApps] = await Promise.all([
        DatabaseService.getJobs(filter),
        DatabaseService.getApplicants(filter)
      ]);
      setJobs(fetchedJobs);
      setApplications(fetchedApps);
      setActiveNode(DatabaseService.getActiveNode());
    } finally {
      if (!silent) setIsSyncing(false);
    }
  };

  useEffect(() => {
    syncDatabase(officeScope || undefined);
    if (syncIntervalRef.current) clearInterval(syncIntervalRef.current);
    syncIntervalRef.current = window.setInterval(() => {
      syncDatabase(officeScope || undefined, true);
    }, 5000);
    return () => {
      if (syncIntervalRef.current) clearInterval(syncIntervalRef.current);
    };
  }, [officeScope, activeNode.id]);

  const handleNewApplication = async (newApp: Applicant) => {
    setIsSyncing(true);
    await DatabaseService.saveApplicant(newApp);
    await syncDatabase(officeScope || undefined);
    setIsSyncing(false);
  };

  const handlePostJob = async (newJob: VerifiedJob) => {
    setIsSyncing(true);
    await DatabaseService.saveJob(newJob);
    await syncDatabase(officeScope || undefined);
    setIsSyncing(false);
  };

  const handleUpdateStatus = async (id: string, status: any) => {
    setIsSyncing(true);
    await DatabaseService.updateApplicantStatus(id, status);
    await syncDatabase(officeScope || undefined);
    setIsSyncing(false);
  };

  const handleNodeChange = async () => {
    if (!nodeInput.trim()) return;
    setIsSyncing(true);
    const node = DatabaseService.setActiveNode(nodeInput.trim().toUpperCase());
    setActiveNode(node);
    setShowNodeModal(false);
    await syncDatabase(officeScope || undefined);
  };

  const handleOfficerLogin = (officeAddress: string) => {
    setOfficeScope(officeAddress);
  };

  const handleQRDetected = (qrCode: string) => {
    const foundJob = jobs.find(j => j.qrCode === qrCode);
    if (foundJob) {
      setApplyingFor(foundJob);
    }
  };

  const renderContent = () => {
    if (previewJob) {
      return <JobNotice job={previewJob} onBack={() => setPreviewJob(null)} />;
    }
    if (applyingFor) {
      return (
        <ApplicationForm 
          job={applyingFor} 
          onBack={() => setApplyingFor(null)} 
          onSubmitted={handleNewApplication}
        />
      );
    }
    switch (activeTab) {
      case 'verify': return <VerificationTool onQRDetected={handleQRDetected} />;
      case 'jobs': return (
        <JobBoard 
          jobs={jobs}
          onScanClick={() => setActiveTab('verify')} 
          onApplyClick={(job) => setApplyingFor(job)}
          onPreviewClick={(job) => setPreviewJob(job)}
          onPostJob={handlePostJob}
          isOfficer={role === UserRole.PORT_OFFICER}
          isSyncing={isSyncing}
          portScope={officeScope}
        />
      );
      case 'report': return <ReportForm />;
      case 'dashboard': return <Dashboard />;
      case 'officer_pool': return (
        <OfficerPortal 
          applications={applications} 
          onUpdateStatus={handleUpdateStatus}
          onNodeSync={(id) => {
            const node = DatabaseService.setActiveNode(id);
            setActiveNode(node);
          }}
          activeNodeId={activeNode.id}
          onOfficerLogin={handleOfficerLogin}
        />
      );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Node Switcher Modal */}
      {showNodeModal && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-lg p-12 shadow-2xl">
            <h3 className="text-4xl font-black text-[#003366] tracking-tighter uppercase italic mb-6">Cloud Hub Settings</h3>
            <p className="text-slate-500 font-bold mb-8 leading-relaxed">Enter a unique ID to connect multiple devices. Use the same ID on your other phone to sync applications.</p>
            <input 
              type="text" 
              value={nodeInput} 
              onChange={e => setNodeInput(e.target.value.toUpperCase())}
              placeholder="e.g. MY_PRIVATE_HUB"
              className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-[#00AEEF] outline-none font-mono font-bold text-[#00AEEF] mb-8"
            />
            <div className="flex gap-4">
              <button onClick={() => setShowNodeModal(false)} className="flex-1 py-5 bg-slate-100 text-slate-500 font-black uppercase tracking-widest rounded-2xl text-[10px]">Cancel</button>
              <button onClick={handleNodeChange} className="flex-1 py-5 bg-[#00AEEF] text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-[#00AEEF]/20 text-[10px]">Connect Hub</button>
            </div>
          </div>
        </div>
      )}

      {!role ? (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f0f9ff,transparent_50%),radial-gradient(circle_at_bottom_left,#f0fdf4,transparent_50%)]"></div>
          
          <div className="absolute top-10 right-10 z-20">
             <button onClick={() => setShowNodeModal(true)} className="flex items-center gap-3 px-6 py-3 bg-white/50 backdrop-blur border border-slate-200 rounded-2xl hover:bg-white transition-all shadow-sm group">
                <div className={`w-2 h-2 rounded-full ${isSyncing ? 'bg-amber-500 animate-ping' : 'bg-[#7AC943]'}`}></div>
                <span className="text-[10px] font-black text-[#003366] uppercase tracking-widest">Hub: {activeNode.id}</span>
                <svg className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
             </button>
          </div>

          <div className="text-center z-10 mb-20 animate-in fade-in zoom-in duration-1000">
            <div className="w-64 h-64 mx-auto mb-8 float-animation">
               <PortLogo className="w-full h-full" />
            </div>
            <h1 className="text-9xl font-black tracking-[-0.05em] uppercase italic leading-none mb-3 bg-clip-text text-transparent bg-gradient-to-b from-[#003366] to-[#001A33]">
              PORT360
            </h1>
            <div className="flex items-center justify-center gap-4">
              <div className="h-[2px] w-12 bg-slate-200"></div>
              <span className="text-[#00AEEF] font-black uppercase tracking-[0.6em] text-[10px] whitespace-nowrap opacity-80">
                Maritime Verification Infrastructure
              </span>
              <div className="h-[2px] w-12 bg-slate-200"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl z-10">
            <button 
              onClick={() => { setRole(UserRole.JOB_SEEKER); setActiveTab('jobs'); setOfficeScope(null); }}
              className="group relative p-12 bg-white border border-slate-100 rounded-[4rem] transition-all hover:border-[#00AEEF]/30 hover:shadow-[0_40px_100px_-20px_rgba(0,174,239,0.12)] text-center overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#00AEEF]/5 rounded-full blur-3xl group-hover:bg-[#00AEEF]/10 transition-all"></div>
              <div className="w-24 h-24 rounded-[2rem] bg-[#00AEEF] text-white flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:scale-110 transition-transform">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="text-4xl font-extrabold tracking-tighter mb-4 italic uppercase text-[#003366]">Job Seekers</h3>
              <p className="text-slate-500 font-semibold text-lg leading-relaxed mb-10 max-w-[280px] mx-auto">Verify authentic maritime roles, apply securely, and protect your career from scams.</p>
              <div className="inline-flex items-center gap-4 py-3 px-8 bg-slate-50 rounded-full text-[#00AEEF] font-black uppercase tracking-widest text-[10px] group-hover:bg-[#00AEEF] group-hover:text-white transition-all shadow-sm">
                Enter Registry <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </div>
            </button>

            <button 
              onClick={() => { setRole(UserRole.PORT_OFFICER); setActiveTab('officer_pool'); }}
              className="group relative p-12 bg-white border border-slate-100 rounded-[4rem] transition-all hover:border-[#7AC943]/30 hover:shadow-[0_40px_100px_-20px_rgba(122,201,67,0.12)] text-center overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#7AC943]/5 rounded-full blur-3xl group-hover:bg-[#7AC943]/10 transition-all"></div>
              <div className="w-24 h-24 rounded-[2rem] bg-[#7AC943] text-white flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:scale-110 transition-transform">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.355r-.015.015V21a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14l6.159-2.122a12.078 12.078 0 01.665 6.479A11.952 11.952 0 0012 21.355z" /></svg>
              </div>
              <h3 className="text-4xl font-extrabold tracking-tighter mb-4 italic uppercase text-[#003366]">Job Recruiters</h3>
              <p className="text-slate-500 font-semibold text-lg leading-relaxed mb-10 max-w-[280px] mx-auto">Official terminal for maritime officers to manage talent pipelines and verify credentials.</p>
              <div className="inline-flex items-center gap-4 py-3 px-8 bg-slate-50 rounded-full text-[#7AC943] font-black uppercase tracking-widest text-[10px] group-hover:bg-[#7AC943] group-hover:text-white transition-all shadow-sm">
                Officer Access <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </div>
            </button>
          </div>
        </div>
      ) : (
        <>
          <header className="sticky top-0 z-[100] glass border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-8 h-24 flex justify-between items-center">
              <div className="flex items-center gap-6 cursor-pointer group" onClick={() => { setRole(null); setPreviewJob(null); setApplyingFor(null); setOfficeScope(null); }}>
                <div className="p-2 bg-white rounded-2xl shadow-lg border border-slate-100 group-hover:scale-110 transition-transform">
                   <PortLogo className="w-12 h-12" />
                </div>
                <div>
                  <h1 className="text-3xl font-black tracking-[-0.04em] uppercase italic leading-none text-[#003366]">PORT360</h1>
                  <span className="text-[9px] font-black text-[#00AEEF] uppercase tracking-[0.4em] mt-1 block">Institutional Secure Node</span>
                </div>
              </div>

              <nav className="hidden lg:flex items-center gap-1.5 p-1.5 bg-slate-100/50 rounded-2xl border border-slate-200 shadow-inner">
                {role === UserRole.JOB_SEEKER ? (
                  <>
                    <button onClick={() => { setActiveTab('jobs'); setPreviewJob(null); setApplyingFor(null); }} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'jobs' ? 'bg-[#003366] text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Vacancies</button>
                    <button onClick={() => { setActiveTab('verify'); setPreviewJob(null); setApplyingFor(null); }} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'verify' ? 'bg-[#003366] text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Verification</button>
                    <button onClick={() => { setActiveTab('report'); setPreviewJob(null); setApplyingFor(null); }} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'report' ? 'bg-[#003366] text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Report</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => { setActiveTab('dashboard'); setPreviewJob(null); setApplyingFor(null); }} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'dashboard' ? 'bg-[#003366] text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Intelligence</button>
                    <button onClick={() => { setActiveTab('officer_pool'); setPreviewJob(null); setApplyingFor(null); }} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'officer_pool' ? 'bg-[#003366] text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Personnel</button>
                    <button onClick={() => { setActiveTab('jobs'); setPreviewJob(null); setApplyingFor(null); }} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'jobs' ? 'bg-[#003366] text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Registry</button>
                  </>
                )}
              </nav>

              <div className="flex items-center gap-6">
                <button onClick={() => setShowNodeModal(true)} className="hidden xl:flex items-center gap-3 px-5 py-3 bg-slate-100 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 transition-all group">
                   <div className={`w-2 h-2 rounded-full ${isSyncing ? 'bg-amber-500 animate-ping' : 'bg-[#7AC943]'}`}></div>
                   <div className="text-right">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block leading-none mb-1">Hub Connect</span>
                      <span className="text-[10px] font-mono font-bold text-[#00AEEF] uppercase">{activeNode.id}</span>
                   </div>
                </button>
                <button onClick={() => { setRole(null); setOfficeScope(null); }} className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all shadow-md group">
                  <svg className="w-7 h-7 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 max-w-7xl w-full mx-auto px-8 py-16">
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              {renderContent()}
            </div>
          </main>
        </>
      )}

      <footer className="bg-[#001A33] py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00AEEF] via-[#7AC943] to-[#00AEEF]"></div>
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="space-y-8">
              <div className="flex items-center gap-6 opacity-30 grayscale brightness-200">
                 <PortLogo className="w-16 h-16" />
                 <div>
                    <span className="font-black text-2xl uppercase tracking-tighter text-white block">PORT360</span>
                    <span className="text-[11px] font-bold text-white uppercase tracking-[0.4em] mt-1">Global Maritime Safety Protocol</span>
                 </div>
              </div>
              <p className="text-slate-500 text-sm max-w-md font-medium leading-relaxed">
                The centralized authentication engine for maritime recruitment. Protecting global port labor via institutional verification.
              </p>
           </div>
           <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="space-y-4">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Registry Node</span>
                 <ul className="text-white text-xs space-y-3 font-bold opacity-60">
                    <li className="text-[#00AEEF]">{activeNode.id}</li>
                    <li>Status: <span className="text-[#7AC943]">ONLINE</span></li>
                    <li>Multi-device active</li>
                 </ul>
              </div>
              <div className="space-y-4">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resources</span>
                 <ul className="text-white text-xs space-y-3 font-bold opacity-60">
                    <li>Safety Tips</li>
                    <li>Officer Manual</li>
                    <li>API Access</li>
                 </ul>
              </div>
              <div className="space-y-4 col-span-2 sm:col-span-1">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Compliance</span>
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <span className="text-[9px] font-mono text-[#7AC943] uppercase block">SSL_TRUST_CERT</span>
                    <span className="text-[9px] font-mono text-white/40 block mt-1 uppercase">V.31.R.99</span>
                 </div>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
