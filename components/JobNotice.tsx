
import React from 'react';
import { VerifiedJob } from '../types';

interface JobNoticeProps {
  job: VerifiedJob;
  onBack: () => void;
}

const JobNotice: React.FC<JobNoticeProps> = ({ job, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-black uppercase tracking-widest text-xs transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Registry Dashboard
        </button>
        <button 
          onClick={() => window.print()} 
          className="px-6 py-3 bg-blue-600 text-white font-black uppercase tracking-widest text-[10px] rounded-xl shadow-lg hover:bg-blue-700 transition-all flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
          Print Formal Notice
        </button>
      </div>

      {/* Official Document UI */}
      <div className="bg-white shadow-2xl rounded-[1rem] overflow-hidden border border-slate-100 print:shadow-none print:border-none p-16 print:p-0">
        <div className="border-[12px] border-slate-900 p-12 min-h-[1000px] flex flex-col">
          {/* Document Header */}
          <div className="flex justify-between items-start border-b-4 border-slate-900 pb-12 mb-12">
            <div>
              <div className="w-20 h-20 bg-slate-900 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.355r-.015.015V21a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14l6.159-2.122a12.078 12.078 0 01.665 6.479A11.952 11.952 0 0012 21.355z" /></svg>
              </div>
              <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-1">Port Authority</h1>
              <p className="text-sm font-black text-blue-600 uppercase tracking-[0.4em]">Maritime Personnel Registry</p>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Registry Serial Number</div>
              <div className="text-2xl font-black font-mono tracking-tighter">{job.id}</div>
              <div className="mt-4 px-4 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest inline-block rounded">Status: Authenticated</div>
            </div>
          </div>

          {/* Document Body */}
          <div className="flex-1 space-y-12">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 block mb-4">Official Announcement</span>
              <h2 className="text-6xl font-black text-slate-900 uppercase tracking-tighter leading-tight mb-6">Maritime Vacancy Notice</h2>
              <div className="bg-slate-50 p-8 rounded-2xl border-2 border-slate-900 border-dashed">
                <div className="text-sm font-black uppercase text-slate-400 mb-2">Position Title</div>
                <div className="text-3xl font-black text-slate-900 uppercase tracking-tighter">{job.title}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-3">Posting Authority</span>
                <p className="text-xl font-black text-slate-900 uppercase">{job.company}</p>
                <p className="text-slate-500 font-bold mt-1 uppercase text-sm tracking-widest">{job.location}</p>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-3">Remuneration Package</span>
                <p className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{job.salary}</p>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-4">Operational Summary & Qualifications</span>
              <p className="text-xl font-medium leading-relaxed text-slate-700 mb-6 italic">"{job.description}"</p>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center gap-4 py-4 border-b border-slate-100">
                  <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center font-black">01</div>
                  <p className="font-bold text-slate-900 uppercase text-sm">Verified Maritime Background Check Mandatory</p>
                </div>
                <div className="flex items-center gap-4 py-4 border-b border-slate-100">
                  <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center font-black">02</div>
                  <p className="font-bold text-slate-900 uppercase text-sm">Official Certification in Port Operations required</p>
                </div>
              </div>
            </div>
          </div>

          {/* Document Footer / QR Anchor */}
          <div className="mt-20 pt-12 border-t-4 border-slate-900 flex justify-between items-end gap-12">
            <div className="flex-1">
              <h4 className="text-xl font-black uppercase tracking-tighter mb-4">Authentication Instruction</h4>
              <p className="text-sm font-medium text-slate-500 leading-relaxed max-w-sm mb-6">
                Applicants must scan the adjacent QR Token using the official **Port360 Secure App** or Google Lens to establish a cryptographically signed application link. 
              </p>
              <div className="flex items-center gap-4 grayscale opacity-40">
                <div className="w-12 h-12 bg-slate-900 rounded"></div>
                <div>
                  <div className="text-[8px] font-black uppercase tracking-widest">Digital Signatory</div>
                  <div className="text-xs font-mono font-bold tracking-tighter text-slate-900">SECURE_ID_HASH_{job.qrCode}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white p-6 border-4 border-slate-900 rounded-3xl shadow-lg mb-4">
                <div className="w-40 h-40 grid grid-cols-8 gap-1 p-2">
                   {Array.from({length: 64}).map((_, i) => (
                    <div key={i} className={`w-full h-full ${Math.random() > 0.4 ? 'bg-slate-900' : 'bg-transparent'}`}></div>
                  ))}
                </div>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Scan to Apply</span>
              <span className="text-[10px] font-mono font-black mt-1 uppercase text-slate-900">{job.qrCode}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobNotice;
