export type ProjectItem = {
  id: string
  title: string
  location: string
  category: string
  image: string
  note: string
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'living-chennai',
    title: 'Living room refresh',
    location: 'Chennai',
    category: 'Interior painting',
    image: '/images/gallery-living.jpg',
    note: 'Full putty, primer, and calm sage finish.',
  },
  {
    id: 'doors-coimbatore',
    title: 'Door & frame polish',
    location: 'Coimbatore',
    category: 'Wood polish',
    image: '/images/gallery-wood.jpg',
    note: 'Teak tone restoration with protective polish.',
  },
  {
    id: 'bedroom-madurai',
    title: 'Textured bedroom wall',
    location: 'Madurai',
    category: 'Texture work',
    image: '/images/gallery-texture.jpg',
    note: 'Feature texture behind the bed headboard.',
  },
  {
    id: 'lobby-trichy',
    title: 'Royal Play lobby',
    location: 'Trichy',
    category: 'Royal Play',
    image: '/images/gallery-royal.jpg',
    note: 'Statement designer finish for the entrance.',
  },
  {
    id: 'kitchen-kochi',
    title: 'Kitchen colour update',
    location: 'Kochi',
    category: 'Interior painting',
    image: '/images/gallery-kitchen.jpg',
    note: 'Fresh coastal tones with clean wet-area care.',
  },
  {
    id: 'exterior-salem',
    title: 'Exterior & waterproofing',
    location: 'Salem',
    category: 'Waterproofing',
    image: '/images/gallery-exterior.jpg',
    note: 'Weather-ready exterior coat with damp protection.',
  },
  {
    id: 'office-erode',
    title: 'Office accent wall',
    location: 'Erode',
    category: 'Commercial',
    image: '/images/gallery-office.jpg',
    note: 'Commercial paint finish with teal feature wall.',
  },
  {
    id: 'transform-sample',
    title: 'Surface transformation',
    location: 'Sample finish',
    category: 'Before & after style',
    image: '/images/showcase-finish.jpg',
    note: 'From preparation to polished accent colour.',
  },
]
