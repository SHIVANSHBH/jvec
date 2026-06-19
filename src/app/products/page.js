'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import HeroBanner from '@/components/HeroBanner'
import { productCategories, products } from '@/data/products'

export default function ProductsPage() {
  return (
    <>
      <HeroBanner
        title="Our Products"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Products' },
        ]}
      />

      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="text-accent font-bold text-xs md:text-sm uppercase tracking-widest">Premium Machinery</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-heading mt-2 md:mt-3 mb-3 md:mb-4">Complete Product Range</h2>
            <p className="text-sm md:text-base text-slate-500 max-w-3xl mx-auto px-2">
              From combined drawing lines to industrial filtration systems, we offer a comprehensive range of heavy machinery
              and automation solutions for the steel processing and manufacturing industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
            {productCategories.map((cat, i) => (
              <motion.div
                key={cat.slug}
                id={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white p-4 md:p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-accent/30 transition-all duration-300 active:scale-[0.98] scroll-mt-24"
              >
                <h3 className="font-bold text-heading text-base md:text-lg mb-3">{cat.name}</h3>
                <ul className="space-y-1.5">
                  {cat.products.map((p) => (
                    <li key={p.slug} className="text-slate-500 text-xs md:text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      <Link href={`/products/${p.slug}`} className="hover:text-accent transition-colors active:text-accent">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl font-extrabold text-heading mb-6 md:mb-8 text-center"
          >
            Featured Machinery
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {products.map((product, i) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="group">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                >
                  <div className="relative h-44 sm:h-48 md:h-52 overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4 md:p-5">
                    <span className="text-accent text-[10px] md:text-xs font-bold uppercase tracking-wider">{product.category}</span>
                    <h4 className="font-bold text-heading text-base md:text-lg mt-1 mb-1.5 md:mb-2">{product.name}</h4>
                    <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-3 line-clamp-3 md:line-clamp-none">{product.description}</p>
                    {product.features && (
                      <ul className="space-y-1 border-t border-slate-100 pt-3">
                        {product.features.map((f) => (
                          <li key={f} className="text-[10px] md:text-xs text-slate-500 flex items-center gap-2">
                            <span className="w-1 h-1 bg-accent rounded-full shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
