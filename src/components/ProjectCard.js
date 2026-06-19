'use client'

import { motion } from 'framer-motion'

export default function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => onClick(project)}
      className="group relative rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="relative h-52 sm:h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent flex items-end p-6">
          <div className="text-white">
            <span className="bg-accent text-white text-xs font-bold uppercase px-2.5 py-1 rounded inline-block mb-2">
              {project.category}
            </span>
            <h3 className="text-lg font-bold leading-tight">{project.title}</h3>
            <p className="text-slate-300 text-sm flex items-center gap-1.5 mt-1">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              {project.client}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
