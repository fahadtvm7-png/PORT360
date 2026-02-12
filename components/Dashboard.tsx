
import React, { useState, useEffect } from 'react';

const Dashboard: React.FC = () => {
  const [liveUploads, setLiveUploads] = useState<any[]>([]);

  useEffect(() => {
    const mockFeed = [
      { id: 'AUTH-90', role: 'Cargo Lead', result: 'SCAM', location: 'Vizhinjam Gate 1' },
      { id: 'AUTH-91', role: 'Stack Manager', result: 'SAFE', location: 'Vizhinjam Main' },
      { id: 'AUTH-92', role: 'Dredge Op', result: 'SCAM', location: 'Outer Berth' },
      { id: 'AUTH-93', role: 'Admin Clerk', result: 'SUSPICIOUS', location: 'Customs Office' }
    ];
    
    let i = 0;
    const intervalId = setInterval(() => {
      setLiveUploads(prev => [mockFeed[i % mockFeed.length], ...prev.slice(0, 4)]);
      i++;
    }, 4000);

    return () => clearInterval(intervalId);
  }, []);

  const stats = [
    { label: 'Intelligence DB', value: '142.5K', sub: 'Known Threats', color: '#003366' },
    { label: 'Clearance', value: '18,290', sub: 'Verified Staff', color: '#7AC943' },
    { label: 'Scam Alerts', value: '4,102', sub: 'High Risk Blocks', color: '#FF4D4D' },
    { label: 'Nodes', value: '28', sub: 'Active Ports', color: '#00AEEF' },
  ];

  const occupationStats = [
    { name: 'Maritime Logistics', targeted: 65, safe: 35 },
    { name: 'Technical Ops', targeted: 42, safe: 58 },
    { name: 'Customs/Admin', targeted: 88, safe: 12 },
    { name: 'Maintenance', targeted: 24, safe: 76 }
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 text-[#00AEEF] font-black uppercase tracking-[0.3em] text-[10px] mb-3">
            <span className="w-2.5 h-2.5 bg-[#00AEEF] rounded-full animate-pulse shadow-[0_0_10px_#00AEEF]"></span>
            Real-Time Threat Vector Network
          </div>
          <h2 className="text-6xl font-black tracking-tighter uppercase italic" style={{ color: '#003366' }}>Admin Dashboard</h2>
          <p className="text-slate-500 text-xl font-bold">Registry Analysis and Security Surveillance</p>
        </div>
        <div className="flex gap-4">
          <button className="px-10 py-5 bg-white border-2 border-slate-100 rounded-2xl font-black text-xs uppercase tracking-widest text-[#003366] shadow-sm hover:shadow-xl transition-all">Export Analysis</button>
          <button className="px-10 py-5 bg-[#003366] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-[#003366]/20 hover:bg-[#00AEEF] transition-all">Issue Global Alert</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-2xl flex flex-col items-center text-center group hover:-translate-y-3 transition-transform cursor-default relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2" style={{ backgroundColor: stat.color }}></div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4">{stat.label}</p>
            <span className="text-6xl font-black text-slate-900 group-hover:scale-110 transition-transform tracking-tighter italic" style={{ color: stat.color }}>{stat.value}</span>
            <span className="text-slate-400 text-[11px] mt-4 font-black uppercase tracking-widest opacity-60">{stat.sub}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl overflow-hidden flex flex-col">
          <div className="p-12 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
            <div>
              <h3 className="font-black text-3xl text-[#003366] uppercase tracking-tighter italic">Threat Analysis Dashboard</h3>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Sector Vulnerability Metrics</p>
            </div>
            <div className="flex gap-2">
               <div className="w-10 h-10 rounded-xl bg-[#7AC943]/10 flex items-center justify-center text-[#7AC943]">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" /></svg>
               </div>
            </div>
          </div>
          <div className="p-12 space-y-12 flex-1">
            {occupationStats.map((occ, i) => (
              <div key={i} className="space-y-5">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[#003366] uppercase text-sm font-black tracking-widest block mb-1">{occ.name}</span>
                    <span className="text-slate-400 text-[10px] font-bold uppercase">Intelligence Sector {i+1}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#FF4D4D] text-[11px] font-black uppercase tracking-widest">{occ.targeted}% Attack Surface</span>
                  </div>
                </div>
                <div className="h-8 bg-slate-100 rounded-[1rem] overflow-hidden flex shadow-inner p-1">
                  <div className="h-full bg-[#FF4D4D] rounded-l-[0.8rem] transition-all duration-1000 shadow-[0_0_20px_rgba(255,77,77,0.3)]" style={{ width: `${occ.targeted}%` }}></div>
                  <div className="h-full bg-[#7AC943] rounded-r-[0.8rem] transition-all duration-1000 shadow-[0_0_20px_rgba(122,201,67,0.3)]" style={{ width: `${occ.safe}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#003366] p-10 flex justify-between items-center">
            <div className="flex gap-10">
              <div className="flex items-center gap-4 text-[#FF4D4D] text-[10px] font-black uppercase tracking-widest">
                <div className="w-4 h-4 bg-[#FF4D4D] rounded-full shadow-[0_0_10px_#FF4D4D]"></div> Target Zones
              </div>
              <div className="flex items-center gap-4 text-[#7AC943] text-[10px] font-black uppercase tracking-widest">
                <div className="w-4 h-4 bg-[#7AC943] rounded-full shadow-[0_0_10px_#7AC943]"></div> Integrity Clear
              </div>
            </div>
            <button className="text-white text-[10px] font-black uppercase tracking-widest hover:text-[#00AEEF] transition-all underline underline-offset-8 decoration-2">Deep Intelligence Access</button>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[3.5rem] shadow-2xl flex flex-col overflow-hidden border border-white/10 relative">
          <div className="p-12 border-b border-white/10 flex justify-between items-center bg-[#00AEEF] text-[#003366]">
            <div>
              <h3 className="font-black text-3xl uppercase tracking-tighter italic leading-none">Scam Alerts</h3>
              <p className="text-[10px] font-black uppercase tracking-widest mt-1 opacity-70">Live Activity Feed</p>
            </div>
            <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 bg-[#003366] rounded-full animate-bounce"></div>
                <div className="w-2.5 h-2.5 bg-[#003366] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2.5 h-2.5 bg-[#003366] rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
          <div className="flex-1 p-10 space-y-8 max-h-[600px] overflow-hidden">
            {liveUploads.map((log, i) => (
              <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 animate-in slide-in-from-bottom-8 duration-700 hover:bg-white/10 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono text-[#00AEEF] font-black tracking-widest uppercase">{log.id}</span>
                  <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg ${log.result === 'SCAM' ? 'bg-[#FF4D4D] text-white shadow-[#FF4D4D]/20' : 'bg-[#7AC943] text-white shadow-[#7AC943]/20'}`}>
                    {log.result}
                  </span>
                </div>
                <div className="font-black text-white text-xl uppercase tracking-tighter italic group-hover:translate-x-2 transition-transform">{log.role}</div>
                <div className="text-[11px] text-slate-400 mt-4 font-black uppercase tracking-widest flex items-center gap-3">
                   <div className="p-2 bg-white/5 rounded-lg text-[#00AEEF]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                   </div>
                   {log.location}
                </div>
              </div>
            ))}
          </div>
          <div className="p-10 bg-black/60 border-t border-white/5">
            <p className="text-[10px] text-slate-500 text-center font-black uppercase tracking-[0.4em] leading-relaxed">
              Global Sync Secured via P360_Protocol<br/>
              <span className="text-[#00AEEF]">Node Integrity: 100% Verified</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
