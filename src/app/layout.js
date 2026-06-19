import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

export const metadata = {
  title: 'J. V ENGG. & CONVEYORS PVT. LTD. | Industrial Automation & Heavy Machinery',
  description: 'Manufacturer of Combined Drawing Lines (CDL), Bar Auto Loaders, Bar Auto Feeder, De-Coilers, Conveyors, Filtration Systems, and Industrial Automation since 2002. ISO 9001:2015 Certified.',
  keywords: 'combined drawing line, CDL, bar peeling machine, straightener, conveyor, industrial filtration, heavy machinery India, JV Engg, Faridabad',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
