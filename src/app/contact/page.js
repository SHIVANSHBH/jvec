'use client'

import { motion } from 'framer-motion'
import HeroBanner from '@/components/HeroBanner'
import ContactForm from '@/components/ContactForm'

export default function ContactPage() {
  return (
    <>
      <HeroBanner
        title="Contact Us"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
      />

      <section className="section-padding">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-bold text-sm uppercase tracking-widest">Get in Touch</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-heading mt-3 mb-4 sm:mb-6">Let&apos;s Discuss Your Requirements</h2>
              <p className="text-slate-500 mb-8 sm:mb-10">
                Have a specific machinery requirement? Our technical team is ready to provide you with a customized solution.
              </p>

              <div className="space-y-6 sm:space-y-8">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    ),
                    title: 'Corporate Office',
                    details: ['50A/26, Industrial Area, N.I.T.', 'Faridabad – 121001 (Haryana), India'],
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                    ),
                    title: 'Manufacturing Works',
                    details: ['Plot No-23/25, 60 ft road', 'Village Nagla Gujran, Faridabad – 121004'],
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    ),
                    title: 'Phone',
                    details: ['+91 9654790757', '+91 9811318819'],
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    ),
                    title: 'Email',
                    details: ['jve_c@hotmail.com', 'sales@jvec.in'],
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-heading">{item.title}</h4>
                      {item.details.map((line) => (
                        <p key={line} className="text-slate-500 text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <ContactForm />
          </div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 rounded-xl overflow-hidden shadow-lg border border-slate-200"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.357951876766!2d77.303576!3d28.443454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdd86f8b5a6d7%3A0x3a6b9c8b4e6f2a8!2s50A%2F26%2C%20Industrial%20Area%2C%20N.I.T.%2C%20Faridabad%2C%20Haryana%20121001!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="J.V. ENGG. & CONVEYORS PVT. LTD. - Faridabad Location"
            />
          </motion.div>
        </div>
      </section>
    </>
  )
}
