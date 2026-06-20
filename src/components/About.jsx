import React from 'react';
import { motion } from 'framer-motion';

const infoCards = [
  { label: 'Education', value: 'B.Tech Computer Science' },
  { label: 'Focus', value: 'Android & Web Development' },
  { label: 'Location', value: 'India' },
  { label: 'Goal', value: 'Software Engineer' }
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-bgMain relative">
      {/* Background Element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-primaryYellow/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-primaryYellow">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primaryYellow rounded"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <p className="text-xl text-textSecondary leading-relaxed mb-8">
              "I am a Computer Science student with a strong interest in Android and Web Development. I enjoy building practical applications that solve real-world problems and continuously learning modern technologies."
            </p>
            <p className="text-lg text-textSecondary leading-relaxed">
              My journey began with a curiosity for how software works, leading me to dive deep into mobile and web ecosystems. I strive to create intuitive, performant, and beautifully designed digital experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {infoCards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-bgCard p-6 rounded-xl border border-white/5 premium-shadow hover:border-primaryYellow/50 transition-colors duration-300"
              >
                <h4 className="text-textSecondary text-sm uppercase tracking-wider mb-2">{card.label}</h4>
                <p className="text-white font-semibold text-lg">{card.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
