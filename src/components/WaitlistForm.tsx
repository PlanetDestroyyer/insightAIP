import { motion } from 'motion/react';
import { User, Mail, GraduationCap, Calendar, Check, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function WaitlistForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    university: '',
    year: '',
    interests: [] as string[],
    source: '',
  });
  const [currentInterest, setCurrentInterest] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setFormData({ ...formData, email });
    setIsValidEmail(validateEmail(email));
  };

  const handleAddInterest = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && currentInterest.trim()) {
      e.preventDefault();
      setFormData({
        ...formData,
        interests: [...formData.interests, currentInterest.trim()],
      });
      setCurrentInterest('');
    }
  };

  const removeInterest = (index: number) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
  };

  return (
    <motion.div
      className="max-w-[600px] mx-auto"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div
        className="p-14 rounded-3xl"
        style={{
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(40px) saturate(120%)',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.5), inset 0 0 80px rgba(37,99,235,0.2)',
        }}
      >
        {/* Form title */}
        <h3 className="text-3xl text-white text-center mb-8">
          Secure Your Spot
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" size={20} />
            <input
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-14 pl-12 pr-4 rounded-xl text-[#e2e8f0] placeholder-[#64748b] outline-none transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.4)';
                e.target.style.background = 'rgba(255,255,255,0.08)';
                e.target.style.border = 'none';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(255,255,255,0.04)';
                e.target.style.border = '1px solid rgba(255,255,255,0.08)';
              }}
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" size={20} />
            <input
              type="email"
              placeholder="you@university.edu"
              value={formData.email}
              onChange={handleEmailChange}
              className="w-full h-14 pl-12 pr-12 rounded-xl text-[#e2e8f0] placeholder-[#64748b] outline-none transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.4)';
                e.target.style.background = 'rgba(255,255,255,0.08)';
                e.target.style.border = 'none';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(255,255,255,0.04)';
                e.target.style.border = '1px solid rgba(255,255,255,0.08)';
              }}
            />
            {isValidEmail && (
              <Check className="absolute right-4 top-1/2 -translate-y-1/2 text-[#10b981]" size={20} />
            )}
          </div>

          {/* University */}
          <div className="relative">
            <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" size={20} />
            <input
              type="text"
              placeholder="Select or type your institution"
              value={formData.university}
              onChange={(e) => setFormData({ ...formData, university: e.target.value })}
              className="w-full h-14 pl-12 pr-4 rounded-xl text-[#e2e8f0] placeholder-[#64748b] outline-none transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.4)';
                e.target.style.background = 'rgba(255,255,255,0.08)';
                e.target.style.border = 'none';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(255,255,255,0.04)';
                e.target.style.border = '1px solid rgba(255,255,255,0.08)';
              }}
            />
          </div>

          {/* Year of Study */}
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" size={20} />
            <select
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              className="w-full h-14 pl-12 pr-4 rounded-xl text-[#e2e8f0] outline-none transition-all duration-200 cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.4)';
                e.target.style.background = 'rgba(255,255,255,0.08)';
                e.target.style.border = 'none';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(255,255,255,0.04)';
                e.target.style.border = '1px solid rgba(255,255,255,0.08)';
              }}
            >
              <option value="" disabled>Select year of study</option>
              <option value="freshman">Freshman</option>
              <option value="sophomore">Sophomore</option>
              <option value="junior">Junior</option>
              <option value="senior">Senior</option>
              <option value="graduate">Graduate</option>
              <option value="phd">PhD</option>
            </select>
          </div>

          {/* Fields of Interest */}
          <div className="relative">
            <div
              className="min-h-[56px] p-3 rounded-xl flex flex-wrap gap-2 items-center transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {formData.interests.map((interest, i) => (
                <motion.div
                  key={i}
                  className="px-3 py-1 rounded-full flex items-center gap-2 text-sm text-white"
                  style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                    boxShadow: '0 0 10px rgba(6,182,212,0.3)',
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span>{interest}</span>
                  <button
                    type="button"
                    onClick={() => removeInterest(i)}
                    className="text-white/80 hover:text-white"
                  >
                    ×
                  </button>
                </motion.div>
              ))}
              <input
                type="text"
                placeholder={formData.interests.length === 0 ? 'e.g., Computer Science, Mathematics, Biology...' : 'Add more...'}
                value={currentInterest}
                onChange={(e) => setCurrentInterest(e.target.value)}
                onKeyDown={handleAddInterest}
                className="flex-1 min-w-[200px] bg-transparent text-[#e2e8f0] placeholder-[#64748b] outline-none"
              />
            </div>
          </div>

          {/* Source */}
          <div className="relative">
            <select
              value={formData.source}
              onChange={(e) => setFormData({ ...formData, source: e.target.value })}
              className="w-full h-14 px-4 rounded-xl text-[#e2e8f0] outline-none transition-all duration-200 cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.4)';
                e.target.style.background = 'rgba(255,255,255,0.08)';
                e.target.style.border = 'none';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(255,255,255,0.04)';
                e.target.style.border = '1px solid rgba(255,255,255,0.08)';
              }}
            >
              <option value="" disabled>How did you hear about us? (optional)</option>
              <option value="twitter">Twitter</option>
              <option value="linkedin">LinkedIn</option>
              <option value="friend">Friend</option>
              <option value="university">University</option>
              <option value="article">Article</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Submit button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-16 rounded-xl text-white text-xl flex items-center justify-center gap-2 cursor-pointer"
            style={{
              background: 'linear-gradient(90deg, #10b981 0%, #06b6d4 50%, #2563eb 100%)',
              backgroundSize: '200% 100%',
              boxShadow: '0 0 40px rgba(6,182,212,0.4)',
            }}
            whileHover={{
              y: -3,
              boxShadow: '0 0 60px rgba(6,182,212,0.6)',
              backgroundPosition: '100% 0',
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            {isSubmitting ? (
              <>
                <motion.div
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                <span style={{ opacity: 0.7 }}>Joining...</span>
              </>
            ) : (
              <>
                <span>Join the Waitlist</span>
                <Sparkles size={20} />
              </>
            )}
          </motion.button>
        </form>

        {/* Waitlist counter */}
        <motion.div
          className="text-center mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div
            className="text-2xl text-[#f97316] inline-flex items-center gap-2"
            style={{
              textShadow: '0 0 20px rgba(249,115,22,0.5)',
            }}
          >
            <span>🔥</span>
            <span>{"You'll be #588 in line"}</span>
          </div>
        </motion.div>

        {/* Privacy text */}
        <p className="text-sm text-[#64748b] text-center mt-2">
          🔒 We respect your privacy. Unsubscribe anytime. No spam, ever.
        </p>

        {/* Perks list */}
        <div className="text-sm text-[#94a3b8] text-center mt-3 space-y-1">
          <div className="flex items-center justify-center gap-2">
            <span className="text-[#10b981]" style={{ filter: 'drop-shadow(0 0 5px rgba(16,185,129,0.5))' }}>✓</span>
            <span>Early access when we launch</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-[#10b981]" style={{ filter: 'drop-shadow(0 0 5px rgba(16,185,129,0.5))' }}>✓</span>
            <span>Exclusive beta features</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-[#10b981]" style={{ filter: 'drop-shadow(0 0 5px rgba(16,185,129,0.5))' }}>✓</span>
            <span>50% off first year</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
