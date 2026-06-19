import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-dark-bg text-white">
      <div className="container-page py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* About */}
          <div>
            <div className="text-xl font-extrabold text-white mb-4 leading-tight">
              J.V. ENGG. & CONVEYORS
              <small className="block text-xs font-semibold text-accent tracking-wider mt-1">PRIVATE LIMITED</small>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              A market leader in manufacturing world-class Bright Bar Machines, Combined Drawing Machines, High-Speed Bar Peeling Machines, and End-to-End Plant Automation since 2002.
            </p>
          </div>

          {/* Directors */}
          <div>
            <h4 className="text-accent font-bold text-sm mb-5 pb-2 border-b border-accent/30 w-fit">Directors</h4>
            <div className="space-y-3 text-slate-400 text-sm">
              <p><strong className="text-white">Mr. Vikram Panchal</strong><br />Mobile: +91-9811318819</p>
              <p><strong className="text-white">Mr. Loveleen Panchal</strong><br />Mobile: +91-9999009492</p>
              <p><strong className="text-white">Mr. Sachin Panchal</strong><br />Mobile: +91-9810708231</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-accent font-bold text-sm mb-5 pb-2 border-b border-accent/30 w-fit">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Company', href: '/company-profile' },
                { label: 'Quality Certificates', href: '/certificates' },
                { label: 'Facility Gallery', href: '/gallery' },
                { label: 'Delivered Projects', href: '/projects' },
                { label: 'Technical Inquiries', href: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-400 text-sm hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-accent font-bold text-sm mb-5 pb-2 border-b border-accent/30 w-fit">Corporate Office</h4>
            <div className="space-y-3 text-slate-400 text-sm">
              <p><strong className="text-white">Address:</strong><br />50A/26, Industrial Area, N.I.T., Faridabad – 121001 (H.R.)</p>
              <p><strong className="text-white">Works:</strong><br />Plot No-23/25, 60 ft road, PO. Pali Sohna Road, Village Nagla Gujran, Faridabad – 121004 (H.R.)</p>
              <p><strong className="text-white">Email:</strong><br />jve_c@hotmail.com, sales@jvec.in</p>
              <p><strong className="text-white">Phone:</strong><br />+91 9654790757</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; 2026 J.V. ENGG. & CONVEYORS PVT. LTD. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/JV-Engg-Coveyors-Pvt-Ltd-102010738729819" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://www.instagram.com/j.v.engg_conveyors_pvt_ltd/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="https://www.youtube.com/channel/UCQMJDbPIqUmuh9c-plZw4Jg/featured" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="YouTube">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
