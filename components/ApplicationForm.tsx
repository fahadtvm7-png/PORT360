
import React, { useState } from 'react';
import { Applicant, VerifiedJob, ApplicantStatus } from '../types';
import { vetApplicant } from '../geminiService';

interface ApplicationFormProps {
  job: VerifiedJob;
  onBack: () => void;
  onSubmitted: (app: Applicant) => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ job, onBack, onSubmitted }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    qualification: '',
    experience: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Background AI Vetting Process
      const vetting = await vetApplicant(formData.name, formData.qualification, job.title);
      
      const newApp: Applicant = {
        id: `APP-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
        name: formData.name,
        qualification: formData.qualification,
        experience: formData.experience,
        rating: vetting.rating,
        securityStatus: vetting.securityStatus,
        status: ApplicantStatus.PENDING,
        appliedFor: job.title,
        submissionDate: new Date().toISOString(),
        phone: formData.phone,
        portLocation: job.portLocation // Important: Inherit location from job
      };
      
      onSubmitted(newApp);
      setSuccess(true);
    } catch (error) {
      console.error("Vetting failed", error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase mb-4">Application Transmitted</h2>
        <p className="text-slate-500 text-xl font-medium max-w-lg mx-auto leading-relaxed">Your professional dossier has been securely encrypted and sent to the {job.title} hiring command at {job.company}.</p>
        <button onClick={onBack} className="mt-12 px-10 py-5 bg-slate-900 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-slate-200">Return to Portal</button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={onBack} className="mb-10 text-slate-400 hover:text-slate-900 font-black uppercase tracking-widest text-xs flex items-center gap-2 group transition-colors">
        <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Abort Application
      </button>

      <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100 relative overflow-hidden">
        {loading && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-md rounded-[3rem] z-50 flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6"></div>
            <p className="text-slate-900 font-black uppercase tracking-widest text-xs">Executing AI Vetting & Security Protocol...</p>
          </div>
        )}

        <div className="mb-12 border-l-4 border-blue-600 pl-8 py-2">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-2">Secure Submission Gateway</div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">{job.title}</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-2">{job.company} | {job.location}</p>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Entry Verification</span>
              <div className="text-xs font-mono font-bold text-slate-900">ID: {job.qrCode}</div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Full Legal Name</label>
              <input 
                type="text" 
                required 
                placeholder="Johnathan Doe" 
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 font-bold" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Mobile Terminal</label>
              <input 
                type="tel" 
                required 
                placeholder="+91 00000 00000" 
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 font-bold" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Primary Qualifications</label>
            <textarea 
              required 
              placeholder="Outline your degrees and maritime certifications..." 
              className="w-full h-32 px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 font-bold resize-none" 
              value={formData.qualification}
              onChange={e => setFormData({...formData, qualification: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Relevant Experience</label>
            <textarea 
              required 
              placeholder="Previous port or maritime experience..." 
              className="w-full h-32 px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 font-bold resize-none" 
              value={formData.experience}
              onChange={e => setFormData({...formData, experience: e.target.value})}
            />
          </div>

          <div className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100">
            <h4 className="font-black text-blue-900 text-sm uppercase mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Integrity Protocol
            </h4>
            <p className="text-blue-700/70 text-xs leading-relaxed">By submitting, you consent to a forensic background audit via the National Port Security Database. False credentials will lead to immediate blacklisting.</p>
          </div>

          <button type="submit" disabled={loading} className="w-full py-6 bg-slate-900 text-white font-black uppercase tracking-widest rounded-2xl shadow-2xl shadow-slate-200 hover:bg-blue-600 transition-all text-xs disabled:opacity-50">
            Finalize and Encrypt Dossier
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
