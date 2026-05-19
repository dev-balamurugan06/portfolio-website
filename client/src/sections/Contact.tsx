import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiGithub, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'sonner';
import { portfolioData } from '@/data/portfolio';
import { containerVariants, itemVariants } from '@/animations/variants';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

type FormSubmitResponse = {
  success?: boolean | string;
  message?: string;
};

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  const contactEndpoint = `https://formsubmit.co/ajax/${portfolioData.social.email}`;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      toast.error('Please fill in all fields before sending.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new URLSearchParams({
        name,
        email,
        _replyto: email,
        message,
        _subject: `New portfolio message from ${name}`,
        _template: 'table',
        _captcha: 'false',
      });

      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      });

      const result = (await response.json().catch(() => null)) as FormSubmitResponse | null;
      const failedByPayload = result?.success === false || result?.success === 'false';

      if (!response.ok || failedByPayload) {
        throw new Error(result?.message || 'Message delivery failed');
      }

      toast.success('Message sent successfully!', {
        description: result?.message || 'I will get back to you soon.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Please try again or email me directly.';

      toast.error('Failed to send message.', {
        description: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen py-20 relative"
      ref={ref}
    >
      <div className="container">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center neon-glow"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {/* Contact Info */}
          <motion.div className="space-y-6 sm:space-y-8" variants={itemVariants}>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-magenta-500 mb-4 sm:mb-6">
                Contact Information
              </h3>
              <p className="text-gray-300 text-sm sm:text-base mb-6 sm:mb-8">
                Feel free to reach out to me for any inquiries or collaboration opportunities.
              </p>
            </div>

            {/* Contact Cards */}
            <motion.div className="space-y-4" variants={containerVariants}>
              {[
                { icon: FiMail, label: 'Email', value: portfolioData.social.email, href: `mailto:${portfolioData.social.email}` },
                { icon: FiPhone, label: 'Phone', value: portfolioData.social.phone, href: `tel:+91${portfolioData.social.phone}` },
                { icon: FiMapPin, label: 'Location', value: portfolioData.social.location, href: '#' },
              ].map(({ icon: Icon, label, value, href }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  className="glass rounded-lg p-3 sm:p-4 flex items-center gap-3 sm:gap-4 hover:scale-105 transition-transform"
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-cyan-400/10 flex items-center justify-center">
                      <Icon className="text-cyan-400" size={20} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs sm:text-sm">{label}</p>
                    <p className="text-white font-mono text-xs sm:text-sm">{value}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants}>
              <p className="text-gray-400 text-xs sm:text-sm mb-4">Follow me on social media</p>
              <div className="flex gap-3 sm:gap-4">
                {[
                  { icon: FiGithub, name: 'GitHub', url: portfolioData.social.github },
                  { icon: FiLinkedin, name: 'LinkedIn', url: portfolioData.social.linkedin },
                  { icon: FiInstagram, name: 'Instagram', url: portfolioData.social.instagram },
                ].map(({ icon: Icon, name, url }) => (
                  <motion.a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg neon-border flex items-center justify-center text-cyan-400 hover:text-magenta-500 transition-colors"
                    whileHover={{ scale: 1.2 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4 sm:space-y-6"
            variants={itemVariants}
          >
            {/* Name Input */}
            <motion.div variants={itemVariants}>
              <label className="block text-gray-300 text-xs sm:text-sm font-mono mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-input border border-border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all"
                placeholder="Your name"
              />
            </motion.div>

            {/* Email Input */}
            <motion.div variants={itemVariants}>
              <label className="block text-gray-300 text-xs sm:text-sm font-mono mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-input border border-border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all"
                placeholder="your@email.com"
              />
            </motion.div>

            {/* Message Input */}
            <motion.div variants={itemVariants}>
              <label className="block text-gray-300 text-xs sm:text-sm font-mono mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-input border border-border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all resize-none"
                placeholder="Your message here..."
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full neon-border px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-mono text-xs sm:text-sm text-cyan-400 hover:bg-cyan-400/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0, 217, 255, 0.8)' }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  Sending...
                </>
              ) : (
                <>
                  <FiSend size={18} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
