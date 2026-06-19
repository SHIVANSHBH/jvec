'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { projects } from '@/data/projects'
import ProjectCard from '@/components/ProjectCard'
import ProjectModal from '@/components/ProjectModal'
import ContactForm from '@/components/ContactForm'

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [slideIndex, setSlideIndex] = useState(0)
  const featuredProducts = products.slice(0, 4)
  const featuredProjects = projects.slice(0, 6)

  const slides = ['/images/banner1.jpg', '/images/banner2.jpg', '/images/banner3.jpg', '/images/banner4.jpg']

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <>
      {/* Hero Slider */}
      <section className="relative h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden bg-primary">
        {slides.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === slideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}
        <div className="container-page relative z-20 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block bg-primary-dark text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-3 sm:px-4 py-1.5 rounded mb-4 sm:mb-6">
              ISO 9001:2015 Certified | Since 2002
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 text-white">
              Welcome to J.V. ENGG. & CONVEYORS PVT. LTD.
            </h1>
            <p className="text-base sm:text-lg text-white/90 mb-6 sm:mb-8 max-w-2xl">
              A market leader in manufacturing world-class Bright Bar Machines, Combined Drawing Machines, High-Speed Bar Peeling Machines,
              Vertical Two Roll Straightener, De-Coiler, Bar Loader/Unloader, and End-to-End Plant Automation since 2002.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link href="/products" className="bg-primary-dark hover:bg-[#8b0019] text-white font-semibold py-3.5 px-8 rounded-[5px] transition-colors duration-200 text-sm text-center">
                Explore Products
              </Link>
              <Link href="/contact" className="border-2 border-white/40 text-white hover:bg-white/10 font-semibold py-3.5 px-8 rounded-[5px] transition-all duration-200 text-sm text-center">
                Get a Quote
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Slide Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === slideIndex ? 'bg-white scale-110' : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-bold text-sm uppercase tracking-widest">Our Machinery</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-heading mt-3 mb-4">Premium Industrial Products</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Engineered for precision, built for longevity. Our machinery serves industries worldwide.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="group">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-heading mb-2">{product.name}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{product.description}</p>
                    <span className="text-accent font-semibold text-sm mt-3 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      View Details <span>&rarr;</span>
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/products" className="btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* About / Stats Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-bold text-sm uppercase tracking-widest">Who We Are</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-heading mt-3 mb-4 sm:mb-6">Engineering Excellence Since 2002</h2>
              <p className="text-slate-500 leading-relaxed mb-6">
                J.V. Engg. & Conveyors Pvt. Ltd. is a market leader in designing and manufacturing world-class bright bar machines, 
                combined drawing lines, high-speed bar peeling machines, and complete plant automation solutions. 
                Our commitment to quality and innovation has made us the preferred partner for leading industrial groups across India and globally.
              </p>
              <Link href="/company-profile" className="btn-primary">Know More About Us</Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { number: '200+', label: 'Machines Delivered' },
                { number: '50+', label: 'Happy Clients' },
                { number: '22+', label: 'Years Experience' },
                { number: '15+', label: 'Countries Served' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 text-center shadow-sm"
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-accent">{stat.number}</div>
                  <div className="text-slate-500 text-xs sm:text-sm font-semibold mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-bold text-sm uppercase tracking-widest">Our Work</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-heading mt-3 mb-4">Delivered Projects</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Successfully commissioned machinery and automation systems across industries.</p>
          </motion.div>

          <p className="text-slate-500 max-w-3xl mx-auto text-center mb-10">
            We have concluded a number of projects across the industry. Due to our reliability and consistency in work,
            we are able to satisfy the exact requirement of clients.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onClick={setSelectedProject} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/projects" className="btn-outline">View All Projects</Link>
          </div>
        </div>
      </section>

      {/* YouTube Videos Section */}
      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Product Videos</span>
            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3 mb-4">Watch Our Machines in Action</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
              <iframe src="https://www.youtube.com/embed/X0BZ5N2V-d8" title="Combined Drawing Line" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
              <iframe src="https://www.youtube.com/embed/6Flj8lsdafM" title="Bar Peeling Machine" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA + Contact Form */}
      <section className="section-padding bg-[#f7f7f7] border-t border-slate-200">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-heading mb-4 sm:mb-6 leading-tight">
                Looking for Exact Machine Requirements?
              </h2>
              <p className="text-slate-500 text-base sm:text-lg mb-6 sm:mb-8">
                Discuss your custom Heavy Machinery, Bar Peeling, Straightening, or Conveyor System with our technical directors Mr. Vikram Panchal, Mr. Loveleen Panchal, or Mr. Sachin Panchal.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'High Precision Quality', desc: 'Tested and verified with modern testing centers.' },
                  { title: 'Rapid Commissioning', desc: 'Expert site engineers for smooth global delivery.' },
                ].map((feature) => (
                  <div key={feature.title} className="bg-white p-5 rounded-xl border border-slate-200 flex items-start gap-3">
                    <svg className="w-6 h-6 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <div>
                      <h4 className="font-bold text-heading text-sm">{feature.title}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  )
}
