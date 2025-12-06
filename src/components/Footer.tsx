import { motion } from 'motion/react';
import { Twitter, Linkedin, MessageCircle, Github } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { Icon: Twitter, href: '#', label: 'Twitter' },
    { Icon: Linkedin, href: '#', label: 'LinkedIn' },
    { Icon: MessageCircle, href: '#', label: 'Discord' },
    { Icon: Github, href: '#', label: 'GitHub' },
  ];

  const productLinks = [
    { name: 'Features', href: '#' },
    { name: 'How It Works', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'Roadmap', href: '#' },
  ];

  const companyLinks = [
    { name: 'About', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <footer
      className="relative px-4 sm:px-6 md:px-12 lg:px-20 py-16"
      style={{
        background: '#0a0a0f',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: 'min(1200px, 100%)' }}>
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1 - Logo & Social */}
          <div className="space-y-6">
            {/* Logo */}
            <div className="text-3xl">
              <span
                style={{
                  background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Insight
              </span>
              <span className="text-[#f97316]">AIP</span>
            </div>

            {/* Tagline */}
            <p className="text-sm text-[#64748b]">
              From insights to mastery
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-[#64748b]"
                  whileHover={{
                    color: '#06b6d4',
                    filter: 'drop-shadow(0 0 15px rgba(6,182,212,0.5))',
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2 - Product Links */}
          <div>
            <h4 className="text-white mb-4">Product</h4>
            <div className="space-y-3">
              {productLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-[#94a3b8]"
                  whileHover={{
                    color: '#06b6d4',
                    textDecoration: 'underline',
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 3 - Company Links */}
          <div>
            <h4 className="text-white mb-4">Company</h4>
            <div className="space-y-3">
              {companyLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-[#94a3b8]"
                  whileHover={{
                    color: '#06b6d4',
                    textDecoration: 'underline',
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          {/* Copyright */}
          <p className="text-sm text-[#64748b]">
            © 2025 InsightAIP. Built with 🧠 for serious learners.
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-6">
            <motion.a
              href="#"
              className="text-sm text-[#64748b]"
              whileHover={{ color: '#ffffff' }}
              transition={{ duration: 0.2 }}
            >
              Privacy Policy
            </motion.a>
            <motion.a
              href="#"
              className="text-sm text-[#64748b]"
              whileHover={{ color: '#ffffff' }}
              transition={{ duration: 0.2 }}
            >
              Terms of Service
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}