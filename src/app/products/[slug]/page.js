'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import HeroBanner from '@/components/HeroBanner'
import { products, productCategories } from '@/data/products'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return (
      <>
        <HeroBanner title="Product Not Found" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'Not Found' }]} />
        <section className="section-padding">
          <div className="container-page text-center">
            <p className="text-slate-500 mb-6">The product you are looking for does not exist.</p>
            <Link href="/products" className="btn-primary">Back to Products</Link>
          </div>
        </section>
      </>
    )
  }

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3)

  const categoryData = productCategories.find((c) => c.name === product.category)

  return (
    <>
      <HeroBanner
        title={product.name}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          ...(categoryData ? [{ label: categoryData.name, href: `/products#${categoryData.slug}` }] : []),
          { label: product.name },
        ]}
      />

      <section className="section-padding">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <img src={product.image} alt={product.name} className="w-full h-56 sm:h-72 md:h-80 object-cover" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              <span className="text-accent font-bold text-[10px] md:text-xs uppercase tracking-widest">{product.category}</span>
              <h1 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-heading mt-1 md:mt-2 mb-3 md:mb-4">{product.name}</h1>
              <p className="text-sm md:text-base text-slate-500 leading-relaxed mb-5 md:mb-6">{product.description}</p>

              {product.features && product.features.length > 0 && (
                <div className="bg-slate-50 rounded-xl p-4 md:p-6 border border-slate-200">
                  <h3 className="font-bold text-heading text-base md:text-lg mb-3 md:mb-4">Key Features</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                    {product.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0 mt-1.5 md:mt-2" />
                        <span className="text-xs md:text-sm text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="btn-primary justify-center sm:justify-start">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  Request Quote
                </Link>
                <Link href="/products" className="btn-outline justify-center sm:justify-start">View All Products</Link>
              </div>
            </motion.div>
          </div>

          {related.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10 md:mt-16 pt-8 md:pt-12 border-t border-slate-200"
            >
              <h2 className="text-xl md:text-2xl font-extrabold text-heading mb-6 md:mb-8">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {related.map((rel, i) => (
                  <Link key={rel.slug} href={`/products/${rel.slug}`} className="group">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                    >
                      <div className="relative h-40 sm:h-44 overflow-hidden">
                        <img src={rel.image} alt={rel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-3 md:p-4">
                        <span className="text-accent text-[10px] md:text-xs font-bold uppercase tracking-wider">{rel.category}</span>
                        <h4 className="font-bold text-heading text-sm md:text-base mt-1">{rel.name}</h4>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
