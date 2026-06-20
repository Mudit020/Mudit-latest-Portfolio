import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

import resumeBuilderImg from '../assets/resume-builder.png';
import carvillaImg from '../assets/carvilla.png';
import musicAppImg from '../assets/music-app.png';
import netflixCloneImg from '../assets/netflix-clone.png';
import codewhisperImg from '../assets/codewhisper.png';

const projects = [
  {
    id: 1,
    title: 'Smart Resume Builder',
    description: 'Professional resume generation platform with modern templates and download functionality.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js'],
    githubLink: 'https://github.com/Mudit020/Smart-Resume-Builder',
    liveLink: 'https://smart-resume-builder-dlro.vercel.app/',
    image: resumeBuilderImg,
  },
  {
    id: 2,
    title: 'CarVilla Website',
    description: 'Modern responsive automobile showcase website with premium UI.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    githubLink: 'https://github.com/Mudit020/carvilla-website-',
    liveLink: 'https://carvilla-website-kohl.vercel.app/',
    image: carvillaImg,
  },
  {
    id: 3,
    title: 'Android Music App',
    description: 'Music player application with playlist and media controls.',
    technologies: ['Java', 'Android Studio', 'Room Database'],
    githubLink: 'https://github.com/Mudit020/Android-Music-App',
    image: musicAppImg,
    isMobile: true,
  },
  {
    id: 4,
    title: 'Netflix Clone',
    description: 'Streaming platform clone with responsive modern design.',
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    githubLink: 'https://github.com/Mudit020/Android-Netflix-Clone-',
    image: netflixCloneImg,
    isMobile: true,
  },
  {
    id: 5,
    title: 'CodeWhisper',
    description: 'AI-powered instant coding assistant for developers.',
    technologies: ['Python', 'React', 'OpenAI API'],
    githubLink: 'https://github.com/Mudit020/CodeWhisper',
    image: codewhisperImg,
  }
];

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-bgMain">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-primaryYellow">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primaryYellow rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative bg-bgCard rounded-2xl overflow-hidden border border-white/5 hover-glow premium-shadow ${index === projects.length - 1 && projects.length % 2 !== 0 ? 'lg:col-span-2 lg:w-1/2 lg:mx-auto' : ''}`}
            >
              {/* Project Image Placeholder */}
              <div 
                className="h-64 md:h-80 w-full bg-gradient-to-br from-bgSecondary to-bgMain overflow-hidden relative border-b border-white/5 cursor-pointer"
                onClick={() => setSelectedImage(project.image)}
              >
                 <div className="absolute inset-0 bg-primaryYellow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 bg-bgMain/80 text-white px-4 py-2 rounded-full text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 backdrop-blur-sm">View Image</span>
                 </div>
                 {/* Real Image */}
                 <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out p-4 flex items-center justify-center">
                    <img src={project.image} alt={project.title} className={`w-full h-full ${project.isMobile ? 'object-contain' : 'object-cover object-top'}`} />
                 </div>
              </div>

              <div className="p-8 relative z-20">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-primaryYellow transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex gap-4">
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-textSecondary hover:text-white transition-colors">
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-textSecondary hover:text-white transition-colors">
                        <FaExternalLinkAlt size={18} />
                      </a>
                    )}
                  </div>
                </div>
                
                <p className="text-textSecondary mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 text-textSecondary text-xs rounded-full border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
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
              alt="Project full view"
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

export default Projects;
