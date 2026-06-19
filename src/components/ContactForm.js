'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [captcha, setCaptcha] = useState(() => {
    const a = Math.floor(Math.random() * 10) + 1
    const b = Math.floor(Math.random() * 10) + 1
    return { a, b, sum: a + b }
  })
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', phone: '', product: 'Combined Drawing Line', message: '', captchaAnswer: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (parseInt(formData.captchaAnswer) !== captcha.sum) {
      alert('Incorrect Captcha! Please calculate the correct sum.')
      const a = Math.floor(Math.random() * 10) + 1
      const b = Math.floor(Math.random() * 10) + 1
      setCaptcha({ a, b, sum: a + b })
      return
    }
    alert(`Thank you, ${formData.name} from ${formData.company}! Your inquiry has been received. Our team will contact you shortly.`)
    setSubmitted(true)
    setFormData({ name: '', company: '', email: '', phone: '', product: 'Combined Drawing Line', message: '', captchaAnswer: '' })
    const a = Math.floor(Math.random() * 10) + 1
    const b = Math.floor(Math.random() * 10) + 1
    setCaptcha({ a, b, sum: a + b })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-white p-5 sm:p-8 rounded-xl shadow-lg border border-slate-200"
    >
      <h3 className="text-xl sm:text-2xl font-extrabold text-heading mb-4 sm:mb-6">Quick Product Inquiry</h3>
      {submitted ? (
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <h4 className="text-xl font-bold text-heading mb-2">Inquiry Submitted!</h4>
          <p className="text-slate-500">Our directors will contact you shortly via jve_c@hotmail.com.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-1.5">Full Name *</label>
              <input type="text" id="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-bold text-slate-700 mb-1.5">Company Name *</label>
              <input type="text" id="company" required value={formData.company} onChange={handleChange} placeholder="XYZ Industrial Corp" className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-1.5">Business Email *</label>
              <input type="email" id="email" required value={formData.email} onChange={handleChange} placeholder="john@company.com" className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-1.5">Phone / WhatsApp *</label>
              <input type="text" id="phone" required value={formData.phone} onChange={handleChange} placeholder="+1 234 567 890" className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
            </div>
          </div>
          <div>
            <label htmlFor="product" className="block text-sm font-bold text-slate-700 mb-1.5">Product Interested In</label>
            <select id="product" value={formData.product} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all">
              <option>Combined Drawing Line (CDL)</option>
              <option>High Speed Bar Peeling Machine</option>
              <option>Vertical Two Roll Straightening</option>
              <option>Conveyors & Industrial Automation</option>
              <option>Other Custom Machine Requirement</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-1.5">Technical Requirements *</label>
            <textarea id="message" required rows="3" value={formData.message} onChange={handleChange} placeholder="Raw material size, production speed, output requirements..." className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"></textarea>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <span className="font-extrabold text-primary text-sm flex items-center gap-1.5">
              Captcha: <span>{captcha.a}</span> + <span>{captcha.b}</span> =
            </span>
            <input
              type="number" id="captchaAnswer" required value={formData.captchaAnswer} onChange={handleChange}
              placeholder="?" className="w-full sm:w-20 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
            />
          </div>
          <button type="submit" className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-3.5 rounded-lg transition-colors duration-200">
            Submit Inquiry Now
          </button>
        </form>
      )}
    </motion.div>
  )
}
