import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import certAi from '../assets/cert-ai.png';
import certAndroid from '../assets/cert-android.png';
import certGoogle from '../assets/cert-google.png';
import certOs from '../assets/cert-os.png';

const certifications = [
  {
    id: 1,
    title: 'AI Lab Certificate',
    issuer: 'University / Institute',
    date: '2025',
    image: certAi,
  },
  {
    id: 2,
    title: 'Android Development',
    issuer: 'Training Provider',
    date: '2024',
    image: certAndroid,
  },
  {
    id: 3,
    title: 'Google Workspace',
    issuer: 'Google',
    date: '2024',
    image: certGoogle,
  },
  {
    id: 4,
    title: 'Operating Systems',
    issuer: 'University / Institute',
    date: '2025',
    image: certOs,
  }
];

const Certifications = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="certifications" className="py-24 px-6 md:px-12 bg-bgMain">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Licenses & <span className="text-primaryYellow">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-primaryYellow rounded mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-bgCard rounded-xl overflow-hidden border border-white/5 hover:border-primaryYellow transition-colors duration-300 premium-shadow block cursor-pointer"
            >
              {/* Image */}
              <div 
                className="h-40 bg-bgSecondary flex items-center justify-center relative overflow-hidden border-b border-white/5 cursor-pointer"
                onClick={() => setSelectedImage(cert.image)}
              >
                <div className="absolute inset-0 bg-primaryYellow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 bg-bgMain/80 text-white px-3 py-1 rounded-full text-xs font-semibold transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 backdrop-blur-sm">View</span>
                </div>
                <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500 ease-out p-2 flex items-center justify-center">
                  <img src={cert.image} alt={cert.title} className="max-w-full max-h-full object-contain object-center" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primaryYellow transition-colors duration-300">{cert.title}</h3>
                <p className="text-sm text-textSecondary mb-2">{cert.issuer}</p>
                <span className="text-xs font-semibold px-2 py-1 bg-white/5 text-white rounded">
                  {cert.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bgMain/90 backdrop-blur-sm p-4 md:p-12 cursor-pointer"
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Certificate full view"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            <button 
              className="absolute top-6 right-6 w-10 h-10 bg-bgCard rounded-full text-white flex items-center justify-center hover:bg-primaryYellow hover:text-bgMain transition-colors z-[101]"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
