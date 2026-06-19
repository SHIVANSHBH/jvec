'use client'

import { motion } from 'framer-motion'

export default function HeroBanner({ title, breadcrumbs = [] }) {
  return (
    <div className="relative bg-primary text-white overflow-hidden">
      <div className="container-page relative py-12 md:py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
        >
          {title}
        </motion.h1>
        {breadcrumbs.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center gap-2 text-sm text-white/80"
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={i}>
                {i > 0 && <span className="mx-2">/</span>}
                {crumb.href ? (
                  <a href={crumb.href} className="text-white font-semibold hover:text-white/90 transition-colors">
                    {crumb.label}
                  </a>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
