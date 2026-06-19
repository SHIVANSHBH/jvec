'use client'

import { motion } from 'framer-motion'
import HeroBanner from '@/components/HeroBanner'

const certificates = [
  { title: 'ISO 9001:2015 Certification', description: 'Certified quality management system for design, manufacture, and supply of industrial machinery and automation equipment.', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80' },
  { title: 'CE Marking Compliance', description: 'European conformity certification for machinery meeting health, safety, and environmental protection standards.', image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80' },
  { title: 'ISO 14001:2015 Environmental', description: 'Environmental management system certification demonstrating our commitment to sustainable manufacturing.', image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80' },
  { title: 'OSHAS 18001 Certification', description: 'Occupational health and safety management system ensuring workplace safety standards.', image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80' },
]

export default function CertificatesPage() {
  return (
    <>
      <HeroBanner
        title="Certificates & Quality Assurance"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Certificates' },
        ]}
      />

      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-bold text-sm uppercase tracking-widest">Quality Assured</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-heading mt-3 mb-4">Our Certifications</h2>
            <p className="text-slate-500 max-w-3xl mx-auto">
              We maintain the highest quality standards through internationally recognized certifications. 
              Every machine we manufacture undergoes rigorous testing and quality assurance processes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col sm:flex-row bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="sm:w-36 md:w-48 h-44 sm:h-auto shrink-0">
                  <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <h3 className="font-bold text-heading text-lg mb-2">{cert.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{cert.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
