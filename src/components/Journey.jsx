import React from 'react';
import { motion } from 'framer-motion';

const timeline = [
  {
    year: '2023',
    title: 'Started B.Tech Computer Science',
    description: 'Began formal education in computer science, learning the fundamentals of programming and software engineering.'
  },
  {
    year: '2024',
    title: 'Learned Android Development',
    description: 'Dived deep into mobile development ecosystem. Mastered Java, Kotlin, and modern tools like Jetpack Compose.'
  },
  {
    year: '2025',
    title: 'Built Multiple Real-World Projects',
    description: 'Applied knowledge to create functional applications, including streaming clones, music players, and smart platforms.'
  },
  {
    year: '2026+',
    title: 'Preparing for GATE 2027 & Expanding Skills',
    description: 'Focusing on advanced concepts, competitive programming, and mastering full-stack web technologies.'
  }
];

const Journey = () => {
  return (
    <section id="journey" className="py-24 px-6 md:px-12 bg-bgSecondary">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-primaryYellow">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-primaryYellow rounded mx-auto"></div>
        </motion.div>

        <div className="relative py-4">
          {/* Vertical Line */}
          <div className="absolute left-[24px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10"></div>
          
          {timeline.map((item, index) => (
            <div key={index} className="relative mb-12 flex flex-col md:flex-row items-center justify-between w-full">
              {/* Dot */}
              <div className="absolute left-[24px] md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-primaryYellow border-4 border-bgSecondary z-10"></div>
              
              {/* Left Spacer for Right-aligned items */}
              {index % 2 !== 0 && <div className="hidden md:block md:w-5/12"></div>}
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className={`w-full pl-16 md:pl-0 md:w-5/12 p-6 bg-bgCard rounded-xl border border-white/5 hover:border-primaryYellow/30 transition-colors duration-300 premium-shadow ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}
              >
                <span className="inline-block px-3 py-1 bg-primaryYellow/10 text-primaryYellow rounded-full text-sm font-bold mb-3">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-textSecondary">{item.description}</p>
              </motion.div>

              {/* Right Spacer for Left-aligned items */}
              {index % 2 === 0 && <div className="hidden md:block md:w-5/12"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
