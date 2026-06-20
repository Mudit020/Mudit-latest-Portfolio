import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "Kotlin", "JavaScript", "Python", "C++"]
  },
  {
    title: "Android",
    skills: ["Jetpack Compose", "MVVM", "Room Database", "Firebase"]
  },
  {
    title: "Web",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js"]
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Android Studio", "VS Code", "Firebase Console"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-bgSecondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-primaryYellow">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primaryYellow rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="bg-bgCard p-8 rounded-2xl border border-white/5 premium-shadow"
            >
              <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primaryYellow"></span>
                {category.title}
              </h3>
              
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {category.skills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="px-5 py-2.5 rounded-full border border-white/10 bg-bgMain text-textSecondary font-medium hover:border-primaryYellow hover:text-white transition-all duration-300 cursor-default hover:shadow-[0_0_15px_rgba(255,195,0,0.15)] hover:-translate-y-1"
                  >
                    {skill}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
