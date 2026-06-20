import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ submitted: false, success: false, message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ submitted: true, success: false, message: 'Please fill out all fields.' });
      return;
    }
    
    setStatus({ submitted: true, success: false, message: 'Sending message...' });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "7d7cfb47-20a5-47bc-bb7b-eb6da9ef153b",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus({ submitted: true, success: true, message: 'Message sent successfully! I will get back to you soon.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ submitted: true, success: false, message: 'Something went wrong. Please try again later.' });
      }
    } catch (error) {
      setStatus({ submitted: true, success: false, message: 'Failed to send message. Check your connection.' });
    }

    setTimeout(() => setStatus({ submitted: false, success: false, message: '' }), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-bgSecondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Build Something <span className="text-primaryYellow text-glow">Amazing</span> Together
          </h2>
          <p className="text-lg text-textSecondary">
            Open to internships, freelance opportunities, collaborations, and software development projects.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Connect with me</h3>
            
            <a href="mailto:muditraj004@gmail.com" className="flex items-center gap-4 p-4 bg-bgCard rounded-xl border border-white/5 hover:border-primaryYellow transition-all duration-300 group">
              <div className="w-12 h-12 bg-bgMain rounded-full flex items-center justify-center text-textSecondary group-hover:text-primaryYellow group-hover:bg-primaryYellow/10 transition-colors">
                <FaEnvelope size={20} />
              </div>
              <div>
                <p className="text-sm text-textSecondary">Email</p>
                <p className="text-white font-medium">muditraj004@gmail.com</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/mudit-raj-gajpal-2b5b74290" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 bg-bgCard rounded-xl border border-white/5 hover:border-primaryYellow transition-all duration-300 group">
              <div className="w-12 h-12 bg-bgMain rounded-full flex items-center justify-center text-textSecondary group-hover:text-primaryYellow group-hover:bg-primaryYellow/10 transition-colors">
                <FaLinkedin size={20} />
              </div>
              <div>
                <p className="text-sm text-textSecondary">LinkedIn</p>
                <p className="text-white font-medium">Mudit Raj Gajpal</p>
              </div>
            </a>

            <a href="https://github.com/Mudit020" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 bg-bgCard rounded-xl border border-white/5 hover:border-primaryYellow transition-all duration-300 group">
              <div className="w-12 h-12 bg-bgMain rounded-full flex items-center justify-center text-textSecondary group-hover:text-primaryYellow group-hover:bg-primaryYellow/10 transition-colors">
                <FaGithub size={20} />
              </div>
              <div>
                <p className="text-sm text-textSecondary">GitHub</p>
                <p className="text-white font-medium">github.com/Mudit020</p>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-2/3 bg-bgCard p-8 md:p-10 rounded-2xl border border-white/5 premium-shadow"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-textSecondary">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-bgMain border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primaryYellow transition-colors"
                    placeholder="Mudit Raj Gajpal"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-textSecondary">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-bgMain border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primaryYellow transition-colors"
                    placeholder="muditraj004@gmail.com"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-textSecondary">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="bg-bgMain border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primaryYellow transition-colors resize-none"
                  placeholder="How can we work together?"
                ></textarea>
              </div>

              {status.submitted && (
                <div className={`p-4 rounded-lg text-sm ${status.success ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 bg-primaryYellow text-bgMain font-bold rounded-lg hover:bg-accentYellow hover:shadow-[0_0_20px_rgba(255,195,0,0.3)] transition-all duration-300 mt-2"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
