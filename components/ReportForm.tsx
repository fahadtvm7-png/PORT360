
import React, { useState } from 'react';

const ReportForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    platform: 'WhatsApp',
    content: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ platform: 'WhatsApp', content: '', phone: '' });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Report a Scam</h2>
          <p className="text-slate-600 mt-2">Help others stay safe by reporting a suspicious job offer you received.</p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-6 rounded-xl flex items-center gap-4 animate-in zoom-in duration-300">
            <div className="bg-emerald-100 p-3 rounded-full">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-lg">Thank you for reporting!</h4>
              <p className="opacity-90">Our team will verify this and add it to the global risk database.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Platform</label>
                <select 
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500"
                  value={formData.platform}
                  onChange={(e) => setFormData({...formData, platform: e.target.value})}
                >
                  <option>WhatsApp</option>
                  <option>Telegram</option>
                  <option>LinkedIn</option>
                  <option>SMS / Text</option>
                  <option>Email</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Sender Phone / Email</label>
                <input 
                  type="text"
                  placeholder="+91 98XXX XXXXX"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Message Content</label>
              <textarea 
                required
                className="w-full h-40 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Paste the suspicious message here..."
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg"
            >
              Submit Report
            </button>
            <p className="text-center text-xs text-slate-400">By submitting, you agree to share this message with our security researchers.</p>
          </form>
        )}
      </div>
    </div>
  );
};

export default ReportForm;
