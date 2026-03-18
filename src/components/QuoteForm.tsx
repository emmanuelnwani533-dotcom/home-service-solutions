import React, { useState } from 'react';
import { Send } from 'lucide-react';

export default function QuoteForm({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <div className={`bg-white p-8 rounded-xl shadow-xl border border-gray-100 ${className}`}>
      <h3 className="font-heading font-bold text-2xl mb-2 text-[var(--color-brand-blue)]">Get a Free Estimate</h3>
      <p className="text-gray-600 mb-6 text-sm">Fill out the form below and we'll get back to you ASAP.</p>
      
      {status === 'success' ? (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg text-center font-medium">
          Thanks! We've received your request and will contact you shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <input 
              type="text" 
              id="name" 
              required
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-[var(--color-brand-orange)] focus:border-transparent outline-none transition-all"
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
            <input 
              type="tel" 
              id="phone" 
              required
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-[var(--color-brand-orange)] focus:border-transparent outline-none transition-all"
              placeholder="(713) 806-9576"
            />
          </div>
          
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service Needed</label>
            <select 
              id="service" 
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-[var(--color-brand-orange)] focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="repair">Roof Repair</option>
              <option value="replacement">Roof Replacement</option>
              <option value="emergency">Emergency Roofing</option>
              <option value="leak">Leak Fix</option>
              <option value="inspection">Free Inspection</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
            <textarea 
              id="message" 
              rows={3}
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-[var(--color-brand-orange)] focus:border-transparent outline-none transition-all resize-none"
              placeholder="Tell us about your roofing issue..."
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            disabled={status === 'submitting'}
            className="w-full bg-[var(--color-brand-orange)] hover:bg-[var(--color-brand-orange-hover)] text-white font-bold py-4 rounded-md transition-colors flex justify-center items-center shadow-md disabled:opacity-70"
          >
            {status === 'submitting' ? 'Sending...' : (
              <>
                Get My Free Quote <Send size={18} className="ml-2" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
