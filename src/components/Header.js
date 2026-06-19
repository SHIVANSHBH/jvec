'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { productCategories } from '@/data/products'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const pathname = usePathname()
  const closeTimer = useRef(null)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/company-profile', label: 'Company Profile' },
    { href: '/products', label: 'Our Products', hasDropdown: true },
    { href: '/certificates', label: 'Certificates' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/projects', label: 'Our Projects' },
    { href: '/contact', label: 'Contact Us' },
  ]

  const isActive = (href) => pathname === href

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }

  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => {
      setDropdownOpen(false)
    }, 200)
  }

  return (
    <>
      {/* Main Header */}
      <header className="bg-white shadow-[0_1px_0_rgba(0,0,0,0.1)] sticky top-0 z-50">
        <div className="container-page flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 no-underline">
            <img src="/images/jvec-logo.png" alt="J.V. ENGG. & CONVEYORS" className="h-10 sm:h-12 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:block relative">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.hasDropdown ? (
                    <button
                      onMouseEnter={openDropdown}
                      onClick={(e) => { e.preventDefault(); setDropdownOpen(!dropdownOpen) }}
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        isActive(link.href) || dropdownOpen
                          ? 'text-primary'
                          : 'text-[#333] hover:text-primary'
                      }`}
                    >
                      {link.label}
                      <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}>
                        <path d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                        isActive(link.href)
                          ? 'text-primary'
                          : 'text-[#333] hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Products Dropdown */}
            <AnimatePresence>
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdown}
                    className="fixed top-20 left-1/2 -translate-x-1/2 bg-white shadow-xl rounded-2xl border border-slate-200 w-[95vw] max-w-[650px] lg:max-w-[750px] xl:max-w-[800px] z-50 overflow-hidden"
                  >
                    <div className="bg-gradient-to-r from-primary to-primary-dark px-4 sm:px-5 xl:px-6 py-2.5 sm:py-3 xl:py-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-white font-bold text-xs sm:text-sm xl:text-base">Our Products</h3>
                        <Link
                          href="/products"
                          onClick={() => setDropdownOpen(false)}
                          className="text-white/80 hover:text-white text-[10px] sm:text-xs xl:text-sm font-medium transition-colors flex items-center gap-1"
                        >
                          View All <span>&rarr;</span>
                        </Link>
                      </div>
                    </div>
                    <div className="p-3 sm:p-4 xl:p-5 max-h-[70vh] overflow-y-auto">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 xl:gap-4">
                        {productCategories.map((cat) => (
                          <div key={cat.slug}>
                            <div className="flex items-center gap-1.5 mb-1 sm:mb-1.5 xl:mb-2 pb-1 sm:pb-1.5 border-b border-slate-100">
                              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary shrink-0" />
                              <span className="font-bold text-slate-800 text-[10px] sm:text-xs xl:text-sm uppercase tracking-wide">{cat.name}</span>
                            </div>
                            <div className="space-y-0.5">
                              {cat.products.map((p) => (
                                <Link
                                  key={p.slug}
                                  href={`/products/${p.slug}`}
                                  onClick={() => setDropdownOpen(false)}
                                  className="block pl-3 sm:pl-3.5 xl:pl-4 py-0.5 sm:py-1 xl:py-1.5 text-[10px] sm:text-[11px] xl:text-xs text-slate-500 hover:text-primary hover:bg-red-50/50 rounded-r-md transition-all duration-150 relative before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-0.5 sm:before:w-1 before:h-0.5 sm:before:h-1 before:rounded-full before:bg-slate-300 hover:before:bg-primary"
                                >
                                  {p.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {menuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-slate-200 bg-white overflow-hidden"
            >
              <div className="container-page py-4 space-y-1">
                {navLinks.map((link) => {
                  if (link.hasDropdown) {
                    return (
                      <div key={link.href}>
                        <button
                          onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                          className={`w-full flex items-center justify-between px-4 py-3 text-sm font-semibold transition-colors ${
                            isActive(link.href) ? 'text-primary' : 'text-[#333]'
                          }`}
                        >
                          {link.label}
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={`transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''}`}>
                            <path d="M19 9l-7 7-7-7"></path>
                          </svg>
                        </button>
                        <AnimatePresence>
                          {mobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 pb-2 space-y-0.5">
                                {productCategories.map((cat) => (
                                  <div key={cat.slug}>
                                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 pt-3 pb-1">{cat.name}</div>
                                    {cat.products.map((p) => (
                                      <Link
                                        key={p.slug}
                                        href={`/products/${p.slug}`}
                                        onClick={() => { setMenuOpen(false); setMobileProductsOpen(false) }}
                                        className="block px-4 py-2 text-sm text-slate-600 hover:text-primary transition-colors"
                                      >
                                        {p.name}
                                      </Link>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  }
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive(link.href) ? 'text-primary' : 'text-[#333] hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
