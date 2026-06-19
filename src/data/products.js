export const productCategories = [
  {
    name: 'Drawing Lines',
    slug: 'drawing-lines',
    products: [
      {
        slug: 'combined-drawing-line',
        name: 'Combined Drawing Line (CDL)',
        description: 'High-performance combined drawing line for precision wire drawing operations.',
        features: ['Heavy-duty construction', 'Automated operation', 'Precision control', 'High productivity'],
      },
    ],
  },
  {
    name: 'Bar Auto Loaders',
    slug: 'bar-auto-loaders',
    products: [
      {
        slug: 'bar-auto-loader',
        name: 'Bar Auto Loader',
        description: 'Automated bar loading system for CNC machines and production lines.',
        features: ['Automatic loading', 'Reduced labor', 'Increased safety', 'High efficiency'],
      },
      {
        slug: 'bar-auto-unloader',
        name: 'Bar Auto Un-Loader',
        description: 'Automated bar unloading system for finished components.',
        features: ['Automated unloading', 'Sorting capability', 'Reduced handling', 'Time-saving'],
      },
      {
        slug: 'bar-auto-feeder',
        name: 'Bar Auto Feeder',
        description: 'Precision bar feeding system for machining operations.',
        features: ['Accurate feeding', 'Variable speed', 'Programmable cycles', 'Reliable performance'],
      },
    ],
  },
  {
    name: 'De-Coilers',
    slug: 'de-coilers',
    products: [
      {
        slug: 'decoiler-90-tilting',
        name: 'De-Coiler (90° Tilting)',
        description: 'Hydraulic 90-degree tilting decoiler for coil handling.',
        features: ['90° tilting mechanism', 'Hydraulic operation', 'Heavy load capacity', 'Smooth operation'],
      },
    ],
  },
  {
    name: 'Conveyors',
    slug: 'conveyors',
    products: [
      {
        slug: 'scraper-conveyor',
        name: 'Scraper Conveyor',
        description: 'Efficient scraper conveyor for chip and waste removal.',
        features: ['Heavy-duty scraper', 'Enclosed design', 'Low maintenance', 'High capacity'],
      },
      {
        slug: 'hinged-belt-chip-conveyor',
        name: 'Hinged Belt Chip Conveyor',
        description: 'Hinged belt conveyor designed for metal chip handling.',
        features: ['Hinged belt design', 'Handles various chips', 'Durable construction', 'Easy maintenance'],
      },
      {
        slug: 'magnetic-chip-conveyor',
        name: 'Magnetic Chip Conveyor',
        description: 'Magnetic conveyor for ferrous chip removal and separation.',
        features: ['Magnetic separation', 'Efficient chip removal', 'Coolant recovery', 'Compact design'],
      },
      {
        slug: 'material-handling-conveyor',
        name: 'Material Handling Conveyor',
        description: 'Versatile conveyor system for various material handling needs.',
        features: ['Customizable design', 'Multiple configurations', 'Heavy load capacity', 'Industrial grade'],
      },
      {
        slug: 'belt-conveyor',
        name: 'Belt Conveyor',
        description: 'Standard belt conveyor for general material transport.',
        features: ['Smooth operation', 'Variable speeds', 'Low noise', 'Long service life'],
      },
      {
        slug: 'gravity-roller-conveyor',
        name: 'Gravity Roller Conveyor',
        description: 'Non-powered roller conveyor for gravity-fed material movement.',
        features: ['No power required', 'Cost-effective', 'Easy installation', 'Flexible layout'],
      },
    ],
  },
  {
    name: 'Filtration Systems',
    slug: 'filtration-systems',
    products: [
      {
        slug: 'compact-band-filter',
        name: 'Compact Band Filter',
        description: 'Compact filtration system for coolant and cutting fluid.',
        features: ['Compact design', 'High filtration', 'Easy cleaning', 'Energy efficient'],
      },
      {
        slug: 'paper-band-cum-magnetic-filter',
        name: 'Paper Band Cum Magnetic Filter',
        description: 'Dual-action filtration combining paper band and magnetic separation.',
        features: ['Dual filtration', 'Superior cleaning', 'Reduced waste', 'Extended fluid life'],
      },
      {
        slug: 'magnetic-separator',
        name: 'Magnetic Separator',
        description: 'Magnetic separator for removing ferrous contaminants from fluids.',
        features: ['Strong magnetic field', 'Easy cleaning', 'Continuous operation', 'High efficiency'],
      },
    ],
  },
  {
    name: 'Machine Protection',
    slug: 'machine-protection',
    products: [
      {
        slug: 'telescopic-cover',
        name: 'Telescopic Cover',
        description: 'Telescopic cover for machine tool protection.',
        features: ['Expandable design', 'Durable material', 'Precision fit', 'Long-lasting'],
      },
      {
        slug: 'bellow-cover',
        name: 'Bellow Cover',
        description: 'Flexible bellow cover for guideway and ball screw protection.',
        features: ['Flexible construction', 'Heat resistant', 'Easy installation', 'Effective sealing'],
      },
      {
        slug: 'cable-drag-chain',
        name: 'Cable Drag Chain',
        description: 'Cable drag chain for cable and hose management.',
        features: ['Organized cable routing', 'Durable material', 'Smooth movement', 'Various sizes'],
      },
      {
        slug: 'oil-skimmer',
        name: 'Oil Skimmer',
        description: 'Oil skimmer for removing tramp oil from coolant tanks.',
        features: ['Efficient oil removal', 'Belt or disc type', 'Easy maintenance', 'Improves coolant life'],
      },
    ],
  },
]

export const products = productCategories.flatMap((cat) =>
  cat.products.map((p) => ({
    ...p,
    id: p.slug,
    category: cat.name,
    image: '/images/project1.jpg',
    specs: p.features,
  }))
)
