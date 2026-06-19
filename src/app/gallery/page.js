'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import HeroBanner from '@/components/HeroBanner'

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', title: 'Manufacturing Facility', category: 'Facility' },
  { src: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80', title: 'CNC Machining Center', category: 'Machinery' },
  { src: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80', title: 'Assembly Line', category: 'Facility' },
  { src: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=800&q=80', title: 'Quality Testing Lab', category: 'Quality' },
  { src: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80', title: 'Heavy Machinery Shop', category: 'Facility' },
  { src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', title: 'Welding & Fabrication', category: 'Production' },
  { src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', title: 'Finished Product Storage', category: 'Warehouse' },
  { src: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80', title: 'Team & Engineers', category: 'Team' },
]

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState(null)
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(galleryImages.map((img) => img.category))]
  const filtered = filter === 'All' ? galleryImages : galleryImages.filter((img) => img.category === filter)

  return (
    <>
      <HeroBanner
        title="Facility Gallery"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Gallery' },
        ]}
      />

      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-bold text-sm uppercase tracking-widest">Our Facility</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-heading mt-3 mb-4">Photo Gallery</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A glimpse into our manufacturing facility, machinery, and team.</p>
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex overflow-x-auto gap-2 sm:gap-3 mb-10 pb-2 sm:pb-0 sm:flex-wrap sm:justify-center scrollbar-hide -mx-6 sm:mx-0 px-6 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`shrink-0 px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  filter === cat ? 'bg-accent text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setLightbox(img)}
                className="group relative h-44 sm:h-56 rounded-xl overflow-hidden cursor-pointer"
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">{img.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="max-w-4xl w-full"
          >
            <img src={lightbox.src} alt={lightbox.title} className="w-full h-auto max-h-[80vh] object-contain rounded-xl" />
            <p className="text-white text-center mt-4 font-semibold">{lightbox.title}</p>
          </motion.div>
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-white text-3xl hover:text-accent transition-colors">&times;</button>
        </motion.div>
      )}
    </>
  )
}
