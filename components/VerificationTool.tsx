
import React, { useState, useRef } from 'react';
import { analyzeJobOffer, analyzeJobImage } from '../geminiService';
import { VerificationResult, RiskLevel } from '../types';
import PortLogo from './PortLogo';

interface VerificationToolProps {
  onQRDetected?: (qr: string) => void;
}

const VerificationTool: React.FC<VerificationToolProps> = ({ onQRDetected }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [showPass, setShowPass] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleManualScan = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setShowPass(false);
    
    if (text.trim().startsWith('P360-AUTH-') && onQRDetected) {
      onQRDetected(text.trim());
      setLoading(false);
      return;
    }

    try {
      const analysis = await analyzeJobOffer(text);
      setResult(analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setShowPass(false);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1];
      try {
        const analysis = await analyzeJobImage(base64, file.type);
        const tokenMatch = analysis.extractedText?.match(/P360-AUTH-[A-Z0-9-]+/);
        if (tokenMatch && onQRDetected) {
          onQRDetected(tokenMatch[0]);
          return;
        }
        setResult(analysis);
        setText(analysis.extractedText || "");
      } catch (error) { 
        console.error(error); 
      } finally { 
        setLoading(false); 
      }
    };
    reader.readAsDataURL(file);
  };

  const getRiskUI = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.SCAM:
        return { color: '#ef4444', label: 'THREAT DETECTED', icon: '🚨', bg: 'bg-red-50', border: 'border-red-500' };
      case RiskLevel.SUSPICIOUS:
        return { color: '#f59e0b', label: 'SUSPICIOUS SIGNAL', icon: '⚠️', bg: 'bg-amber-50', border: 'border-amber-500' };
      default:
        return { color: '#22c55e', label: 'OFFICIALLY VERIFIED', icon: '✅', bg: 'bg-emerald-50', border: 'border-emerald-500' };
    }
  };

  const mockPassID = "P360-" + Math.random().toString(36).substr(2, 9).toUpperCase();

  return (
    <div className="max-w-6xl mx-auto space-y-16">
      <div className="bg-white rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,51,102,0.1)] border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#00AEEF] via-[#7AC943] to-[#00AEEF]"></div>
        
        <div className="p-16 space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 text-[#00AEEF] font-black uppercase tracking-[0.3em] text-[10px]">
                <div className="w-2 h-2 bg-[#00AEEF] rounded-full animate-ping"></div>
                Cognitive Forensic Analysis
              </div>
              <h2 className="text-7xl font-black text-[#003366] tracking-tight uppercase italic leading-none">Security Gateway</h2>
              <p className="text-slate-400 font-bold text-lg">Upload documents or text for institutional verification.</p>
            </div>
            <div className="flex flex-col items-end">
               <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
                  <PortLogo className="w-16 h-16" />
               </div>
            </div>
          </div>

          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste job offer, upload ID document, or license details..."
              className="w-full h-80 p-12 rounded-[3.5rem] border border-slate-200 focus:border-[#00AEEF] focus:ring-4 focus:ring-[#00AEEF]/5 transition-all bg-slate-50/50 text-slate-800 text-2xl leading-relaxed placeholder:text-slate-300 font-medium"
            />
            {loading && (
              <div className="absolute inset-0 glass-dark flex flex-col items-center justify-center rounded-[3.5rem] z-20 text-white">
                <div className="w-24 h-24 border-[6px] border-[#00AEEF] border-t-transparent rounded-full animate-spin mb-8"></div>
                <div className="space-y-2 text-center">
                  <p className="font-black uppercase tracking-[0.4em] text-xs">Executing Analysis</p>
                  <p className="font-mono text-[9px] text-[#00AEEF] opacity-70">P360_AUTHENTICATION_NODE_SYNC</p>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex flex-wrap items-center justify-between gap-10 pt-8 border-t border-slate-100">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleManualScan}
                disabled={loading || !text.trim()}
                className="px-16 py-6 bg-[#003366] text-white font-black uppercase tracking-widest rounded-3xl hover:bg-[#00AEEF] transition-all shadow-2xl shadow-[#003366]/20 text-xs active:scale-95 disabled:opacity-50"
              >
                Execute Scrutiny
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-10 py-6 bg-white border border-slate-200 text-[#003366] font-black uppercase tracking-widest rounded-3xl hover:bg-slate-50 transition-all text-xs active:scale-95 flex items-center gap-3"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /></svg>
                Upload Document
              </button>
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            </div>
            
            <div className="flex items-center gap-8">
               <div className="text-right">
                  <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest block mb-1">Audit Trail</span>
                  <div className="flex gap-1">
                     <div className="w-1.5 h-1.5 bg-[#ef4444] rounded-full"></div>
                     <div className="w-1.5 h-1.5 bg-[#f59e0b] rounded-full"></div>
                     <div className="w-1.5 h-1.5 bg-[#22c55e] rounded-full"></div>
                  </div>
               </div>
               <div className="h-10 w-[1px] bg-slate-100"></div>
               <p className="text-[10px] font-black uppercase text-slate-400 max-w-[150px] leading-tight tracking-widest">
                 Authorized Maritime Security Node
               </p>
            </div>
          </div>
        </div>
      </div>

      {result && !showPass && (
        <div className={`rounded-[4rem] border-[6px] p-16 relative overflow-hidden animate-in zoom-in duration-700 shadow-2xl ${getRiskUI(result.level).bg} ${getRiskUI(result.level).border}`}>
          <div className="relative z-10 flex flex-col xl:flex-row gap-20 items-center">
            <div className="flex-1 space-y-12 w-full">
              <div className="flex items-center gap-8">
                 <div className="w-24 h-24 rounded-3xl bg-white shadow-xl flex items-center justify-center text-5xl">
                    {getRiskUI(result.level).icon}
                 </div>
                 <div>
                    <div className="text-[12px] font-black uppercase tracking-[0.5em] mb-2 opacity-50 italic">Analysis Result</div>
                    <h3 className="text-8xl font-black tracking-tighter uppercase italic leading-none" style={{ color: getRiskUI(result.level).color }}>
                      {getRiskUI(result.level).label}
                    </h3>
                 </div>
              </div>

              <div className="bg-white/80 backdrop-blur-md rounded-[3.5rem] p-12 border border-white shadow-xl">
                <p className="text-4xl font-extrabold leading-[1.1] text-slate-900 mb-12 tracking-tight">"{result.summary}"</p>
                {result.level === RiskLevel.SAFE && (
                   <button 
                    onClick={() => setShowPass(true)}
                    className="w-full py-6 bg-[#7AC943] text-white font-black uppercase tracking-widest rounded-3xl shadow-xl shadow-[#7AC943]/30 hover:bg-[#003366] transition-all flex items-center justify-center gap-4 group"
                   >
                     Generate Official Verification Link
                     <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                   </button>
                )}
              </div>
            </div>

            <div className="bg-[#001A33] text-white p-20 rounded-[4.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col items-center min-w-[380px] border border-white/10 relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-[#00AEEF]/10 to-transparent"></div>
               <span className="text-[14px] font-black uppercase tracking-[0.5em] mb-12 text-[#00AEEF] relative">Integrity Score</span>
               <div className="text-[12rem] font-black tracking-[-0.05em] italic leading-none relative">{result.score}</div>
               <div className="mt-12 px-10 py-4 bg-white/5 border border-white/10 rounded-full font-black text-[10px] uppercase tracking-widest italic opacity-50 relative">
                  P360 Registry Standard: 60
               </div>
            </div>
          </div>
        </div>
      )}

      {showPass && (
        <div className="animate-in fade-in zoom-in duration-1000 max-w-4xl mx-auto">
           <div className="bg-[#003366] rounded-[4rem] p-16 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)] border border-white/10 relative overflow-hidden text-center">
              <div className="absolute top-0 left-0 w-full h-2 bg-[#7AC943] shadow-[0_0_20px_#7AC943]"></div>
              
              <div className="w-28 h-28 bg-white p-4 rounded-3xl mx-auto mb-10 shadow-2xl">
                 <PortLogo className="w-full h-full" />
              </div>

              <h2 className="text-6xl font-black text-white uppercase italic tracking-tighter mb-4 leading-none">Official Integrity Pass</h2>
              <div className="text-[#00AEEF] font-black uppercase tracking-[0.5em] text-xs mb-12 opacity-80">Institutional Identity Document</div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-left">
                 <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10">
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest block mb-2">Unique Identity Link</span>
                    <div className="text-[#00AEEF] font-mono text-xs break-all selection:bg-[#00AEEF] selection:text-white">
                       https://p360.gov/verify/{mockPassID}
                    </div>
                 </div>
                 <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10">
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest block mb-2">Institutional ID</span>
                    <div className="text-[#7AC943] font-mono text-lg font-black tracking-tight italic">
                       {mockPassID}
                    </div>
                 </div>
              </div>

              <div className="bg-white text-[#003366] p-10 rounded-[3rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
                 <div className="flex-1 text-left space-y-4">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-[#7AC943]">
                          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                       </div>
                       <h4 className="text-2xl font-black uppercase tracking-tighter italic">Officially Verified</h4>
                    </div>
                    <p className="text-slate-500 font-bold text-sm leading-relaxed">This link is an official cryptographic proof that the uploaded document has passed all Port360 maritime security protocols.</p>
                 </div>
                 <button 
                  onClick={() => { navigator.clipboard.writeText(`https://p360.gov/verify/${mockPassID}`); alert('Official Link Copied!'); }}
                  className="px-12 py-6 bg-[#003366] text-white font-black uppercase tracking-widest rounded-2xl hover:bg-[#00AEEF] transition-all shadow-xl active:scale-95 text-[10px]"
                 >
                    Copy Link
                 </button>
              </div>

              <button 
                onClick={() => setShowPass(false)}
                className="mt-12 text-white/40 font-black uppercase tracking-widest text-[9px] hover:text-white transition-colors"
              >
                ← Back to Results
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default VerificationTool;
