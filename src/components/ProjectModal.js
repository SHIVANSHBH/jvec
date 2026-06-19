'use client'

import { motion, AnimatePresence } from 'framer-motion'

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-6"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-xl overflow-hidden max-w-3xl w-full"
        >
          <img src={project.image} alt={project.title} className="w-full h-80 object-cover" />
          <div className="p-6">
            <span className="bg-accent text-white text-xs font-bold uppercase px-2.5 py-1 rounded inline-block mb-3">
              {project.category}
            </span>
            <h3 className="text-2xl font-bold text-heading mb-2">{project.title}</h3>
            <p className="text-slate-500">{project.description}</p>
            <p className="text-slate-600 font-semibold mt-3">Client: {project.client}</p>
          </div>
          <button onClick={onClose} className="absolute top-4 right-4 bg-black/60 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors text-lg">
            &times;
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
