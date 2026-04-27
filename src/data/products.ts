export interface Product {
  id: number
  name: string
  tagline: string
  image: string
  description: string
  shortDescription: string
  category: string
  features: string[]
  specs: Array<{ label: string; value: string }>
  primary?: boolean
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'LH350 Helicopter Helmet',
    tagline: 'Built for protection, comfort, and reliable performance in demanding flight conditions.',
    image: '/placeholder.png',
    category: 'Pilot Helmets',
    primary: true,
    shortDescription:
      'A next-generation aviation helmet designed for pilots and crew operating in helicopter, transport, and training environments.',
    description:
      "The LH350 is a next-generation aviation helmet designed for pilots and crew operating in helicopter, transport, and training environments. Engineered with a lightweight composite shell, the LH350 delivers strong protection without adding unnecessary weight. The adjustable fit system accommodates multiple shell sizes for a secure, comfortable fit across a wide range of head profiles. Enhanced hearing protection ensures clear communication in high-noise environments, while the helmet's design promotes natural head mobility critical during flight. Modular, replaceable components make field maintenance straightforward and cost-effective.",
    features: [
      'Lightweight composite construction for strong protection and reduced weight',
      'Adjustable fit system with multiple shell sizes for comfort and stability',
      'Enhanced hearing protection for improved communication',
      'Designed for natural head mobility during flight',
      'Easy maintenance with modular and replaceable components',
    ],
    specs: [
      { label: 'Construction', value: 'Lightweight Composite' },
      { label: 'Fit System', value: 'Adjustable Multi-Size' },
      { label: 'Hearing Protection', value: 'Enhanced' },
      { label: 'Head Mobility', value: 'Optimized' },
      { label: 'Maintenance', value: 'Modular Design' },
    ],
  },
  {
    id: 2,
    name: 'LH250 Flight Helmet',
    tagline: 'A lightweight and reliable solution for everyday operational and training use.',
    image: '/placeholder.png',
    category: 'Pilot Helmets',
    shortDescription:
      'A dual-visor aviation helmet designed for pilots and crew operating in helicopter, transport, and training environments.',
    description:
      "The LH250 is a dual-visor aviation helmet designed for pilots and crew operating in helicopter, transport, and training environments. The lightweight dual visor system — with UV400 protection and multiple lens options — adapts to varying light conditions without compromising the pilot's field of view. An aramid and carbon fiber shell provides reliable impact protection, while the secure, adjustable retention system maintains helmet position through demanding maneuvers. High passive noise reduction improves communication in high-noise environments. A balanced center of gravity supports excellent head mobility and extended comfort, and the removable padding system simplifies maintenance and hygiene.",
    features: [
      'Lightweight dual visor design',
      'Aramid and carbon fiber shell for impact protection',
      'Secure and adjustable retention system',
      'High level of passive noise reduction',
      'UV400 visors with multiple lens options',
      'Balanced center of gravity for natural stability',
      'Excellent head mobility and comfort',
      'Easy maintenance with removable padding system',
    ],
    specs: [
      { label: 'Visor System', value: 'Dual Visor' },
      { label: 'Shell Material', value: 'Aramid & Carbon Fiber' },
      { label: 'Noise Reduction', value: 'High Passive NRR' },
      { label: 'Visor Protection', value: 'UV400' },
      { label: 'Balance', value: 'Optimized Center of Gravity' },
      { label: 'Padding System', value: 'Removable' },
    ],
  },
]

export default products
