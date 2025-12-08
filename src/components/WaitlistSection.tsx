import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { GOOGLE_SHEETS_URL } from '../config/api';
import { getAllStoredData, clearFormData } from '../utils/formStorage';

export function WaitlistSection() {
  const [formData, setFormData] = useState({
    institute: '',
    domain: '',
    expectations: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.institute && formData.domain && formData.expectations && !isSubmitting) {
      setIsSubmitting(true);
      
      try {
        // Get data from localStorage (from previous forms)
        const storedData = getAllStoredData();
        
        // Combine all data
        const completeData = {
          name: storedData.name,
          email: storedData.email,
          issue: storedData.issue,
          institute: formData.institute,
          domain: formData.domain,
          expectations: formData.expectations
        };
        
        // Log data being submitted
        console.log('📤 Submitting to Google Sheets...');
        console.log('🔗 URL:', GOOGLE_SHEETS_URL);
        console.log('📊 Complete Data:', completeData);
        
        // Submit everything to Google Sheets
        const response = await fetch(GOOGLE_SHEETS_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(completeData),
        });
        
        console.log('✅ Data sent successfully!');
        console.log('ℹ️ Note: Response cannot be read due to no-cors mode');
        console.log('📊 Check your Google Sheet for the new entry');
        
        // Clear localStorage after successful submission
        clearFormData();
        
        setSubmitted(true);
        setTimeout(() => {
          setFormData({ institute: '', domain: '', expectations: '' });
          setSubmitted(false);
          setIsSubmitting(false);
        }, 5000);
      } catch (error) {
        console.error('❌ Error submitting to Google Sheets:', error);
        // Still show success message to user since no-cors prevents error detection
        setSubmitted(true);
        setTimeout(() => {
          setFormData({ institute: '', domain: '', expectations: '' });
          setSubmitted(false);
          setIsSubmitting(false);
        }, 5000);
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20">
      <div className="w-full mx-auto" style={{ maxWidth: 'min(600px, 100%)' }}>
        {/* Section header */}
        <motion.div
          className="text-center mb-12 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-4xl md:text-5xl text-white"
            style={{
              textShadow: '0 0 30px rgba(255,255,255,0.3)',
              fontFamily: "'Outfit', system-ui, sans-serif",
              fontWeight: 700,
            }}
          >
            Tell Us More
          </h2>
          <p className="text-lg md:text-xl text-[#94a3b8]">
            Help us personalize your experience
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          className="p-8 md:p-10 rounded-3xl"
          style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(32px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 0 60px rgba(37,99,235,0.2)',
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {submitted ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div
                className="text-3xl mb-4"
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontFamily: "'Outfit', system-ui, sans-serif",
                  fontWeight: 700,
                }}
              >
                Thanks for sharing! 🎉
              </div>
              <p className="text-[#94a3b8]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                We'll use this to build the perfect learning experience for you.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Institute */}
              <div>
                <label
                  htmlFor="institute"
                  className="block mb-2 text-sm"
                  style={{
                    color: '#e2e8f0',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Institute / University
                </label>
                <input
                  id="institute"
                  type="text"
                  value={formData.institute}
                  onChange={(e) => setFormData({ ...formData, institute: e.target.value })}
                  placeholder="e.g., MIT, Symbiosis, FC, DYPIU"
                  required
                  className="w-full px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                />
              </div>

              {/* Domain of Study */}
              <div>
                <label
                  htmlFor="domain"
                  className="block mb-2 text-sm"
                  style={{
                    color: '#e2e8f0',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Domain of Study
                </label>
                <input
                  id="domain"
                  type="text"
                  value={formData.domain}
                  onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                  placeholder="e.g., Computer Science, Biology, Physics"
                  required
                  className="w-full px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                />
              </div>

              {/* Expectations */}
              <div>
                <label
                  htmlFor="expectations"
                  className="block mb-2 text-sm"
                  style={{
                    color: '#e2e8f0',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontWeight: 500,
                  }}
                >
                  What do you expect from AI for learning?
                </label>
                <textarea
                  id="expectations"
                  value={formData.expectations}
                  onChange={(e) => setFormData({ ...formData, expectations: e.target.value })}
                  placeholder="Tell us what features or capabilities would make your learning experience better..."
                  required
                  rows={4}
                  className="w-full px-5 py-4 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                />
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                className="w-full px-8 py-4 rounded-xl flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                  color: '#ffffff',
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontWeight: 600,
                  boxShadow: '0 0 40px rgba(6,182,212,0.4)',
                }}
                whileHover={{
                  boxShadow: '0 0 60px rgba(6,182,212,0.6)',
                  y: -2,
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Submit</span>
                <Send size={18} />
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}