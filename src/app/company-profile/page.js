'use client'

import { motion } from 'framer-motion'
import HeroBanner from '@/components/HeroBanner'

export default function CompanyProfilePage() {
  return (
    <>
      <HeroBanner
        title="Company Profile"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Company Profile' },
        ]}
      />

      <section className="section-padding">
        <div className="container-page">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start mb-12 md:mb-16">
                <div>
                  <span className="text-accent font-bold text-sm uppercase tracking-widest">About Us</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-heading mt-3 mb-4 sm:mb-6">J.V. ENGG. & CONVEYORS PRIVATE LIMITED</h2>
                  <p className="text-slate-500 leading-relaxed mb-4">
                    Established in 2002, J.V. Engg. & Conveyors Pvt. Ltd. has grown to become a market leader in the design, 
                    manufacture, and supply of world-class bright bar machines, combined drawing lines, high-speed bar peeling 
                    machines, and complete plant automation solutions.
                  </p>
                  <p className="text-slate-500 leading-relaxed mb-4">
                    Our state-of-the-art manufacturing facility in Faridabad is equipped with modern CNC machining centers, 
                    enabling us to deliver precision-engineered machinery that meets the highest international standards.
                  </p>
                  <p className="text-slate-500 leading-relaxed">
                    We serve a diverse range of industries including automotive, aerospace, steel processing, and general engineering, 
                    with machines exported to over 15 countries worldwide.
                  </p>
                </div>
                <div className="rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                    alt="Manufacturing Facility"
                    className="w-full h-60 sm:h-80 object-cover rounded-xl"
                  />
                </div>
              </div>
            </motion.div>

            {/* Infrastructure */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-heading mb-4 text-center">Infrastructure</h3>
              <p className="text-slate-500 leading-relaxed text-center max-w-3xl mx-auto mb-8">
                We have developed a strong infrastructure in the Industrial Town of Faridabad, Haryana. Our superior 
                technological application in the manufacturing process establishes us as the undisputed leader in our field. 
                Additionally, we are capable of incorporating the desired quality into each product that we manufacture. 
                We provide the best working conditions for our employees through the use of state-of-the-art infrastructure. 
                Additionally, because we are located in an industrial area, we have easy access to all necessary support for 
                new tools, fabrication, equipment maintenance, and tool maintenance facilities.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { title: 'Manufacturing Unit', desc: '5000+ sq. ft. facility with heavy-duty CNC machines, lathes, and welding setup.' },
                  { title: 'Quality Control', desc: 'In-house quality testing lab with modern inspection and measurement equipment.' },
                  { title: 'Design & R&D', desc: 'Expert engineering team for custom machine design and continuous innovation.' },
                ].map((item) => (
                  <div key={item.title} className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
                    <h4 className="font-bold text-heading mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Scope */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16 p-6 sm:p-8 bg-slate-50 rounded-xl border border-slate-200"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-heading mb-4">Scope</h3>
              <p className="text-slate-500 leading-relaxed">
                We manufacture and supply a variety of products including Combine Drawing Machines, High speed Bar Peeling 
                Machine, Bar Autoloaders and Unloaders, Bar auto feeders, Vertical Two Roll Straightener, De-coiler/payoff-90*
                tilting.
              </p>
            </motion.div>

            {/* After Sale Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-heading mb-4 text-center">Our After Sale Services</h3>
              <p className="text-slate-500 leading-relaxed max-w-3xl mx-auto">
                Our after-sales and spare parts departments are staffed by experts with years of experience and demonstrated 
                expertise in machine maintenance. We are available 365 days a year to perform any tune-ups you may require 
                or to assist you in the event of unexpected downtime.
              </p>
            </motion.div>

            {/* Product Quality */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-heading mb-4 text-center">Our Product Quality</h3>
              <p className="text-slate-500 leading-relaxed max-w-3xl mx-auto mb-6">
                We ensure a high-quality output by maximising the use of technology, and our products and machinery are 
                subjected to routine inspections and quality control procedures. We strive for continuous growth and go 
                above and beyond industry standards in order to provide our clients with the highest level of satisfaction. 
                This is accomplished through effective team participation and the implementation of customer perspectives 
                and requirements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {[
                  'To Produce a Product of Superior Quality',
                  'To ensure that the product is delivered in accordance with the customer\'s specifications',
                  'To minimise rejection at the customer\'s end',
                  'To minimise rejections throughout the manufacturing process',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 bg-white p-4 rounded-lg border border-slate-200">
                    <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    <span className="text-slate-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quality Policy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16 p-6 sm:p-8 bg-red-50 rounded-xl border border-primary/20"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-heading mb-4">Quality Policy</h3>
              <p className="text-slate-600 leading-relaxed">
                We at J.V. ENGG. & CONVEYORS PVT. LTD are committed to continuously improving the quality of our products 
                and related services in order to satisfy our customers. This is accomplished through active team participation 
                and the incorporation of customer perspectives and requirements. The overall quality objectives are further 
                subdivided into functional quality objectives and are implemented across the organization&apos;s various functions.
              </p>
            </motion.div>

            {/* Directors */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h3 className="text-2xl font-extrabold text-heading mb-6">Our Leadership</h3>
              <p className="text-slate-500 max-w-2xl mx-auto mb-8">
                Led by experienced technical directors with decades of combined expertise in heavy machinery design, 
                industrial automation, and turnkey project execution.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { name: 'Mr. Vikram Panchal', role: 'Director', phone: '+91-9811318819' },
                  { name: 'Mr. Loveleen Panchal', role: 'Director', phone: '+91-9999009492' },
                  { name: 'Mr. Sachin Panchal', role: 'Director', phone: '+91-9810708231' },
                ].map((director) => (
                  <div key={director.name} className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <h4 className="font-bold text-heading">{director.name}</h4>
                    <p className="text-accent text-sm font-medium">{director.role}</p>
                    <p className="text-slate-500 text-sm mt-1">{director.phone}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
