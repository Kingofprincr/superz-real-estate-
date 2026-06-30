import { Property, Agent, BlogPost } from './types';

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'Vikram Malhotra',
    title: 'Luxury Lead Specialist',
    email: 'vikram@superzrealestate.com',
    phone: '+91 98765 43210',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    bio: 'With over 12 years of experience in luxury housing segments across NCR, Vikram Malhotra has built an elite reputation for representing the finest residential estates in Gurugram.',
    rating: 4.9,
    specialties: ['Luxury Villas', 'Strategic Land Acquisition', 'Investment Advising'],
    isOnline: true,
    listingCount: 8
  },
  {
    id: 'agent-2',
    name: 'Ananya Roy',
    title: 'Senior Portfolio Manager',
    email: 'ananya@superzrealestate.com',
    phone: '+91 98765 12345',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    bio: 'Ananya specializes in high-end penthouse suites and boutique apartments in prime urban corridors. She holds a master\'s in real estate finance.',
    rating: 4.8,
    specialties: ['Luxury Apartments', 'Corporate Relocation', 'Contract Negotiation'],
    isOnline: false,
    listingCount: 5
  },
  {
    id: 'agent-3',
    name: 'Kabir Mehta',
    title: 'Heritage & Estate Advisor',
    email: 'kabir@superzrealestate.com',
    phone: '+91 98765 56789',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300',
    bio: 'Kabir advises clients on historically significant architectural masterpieces, countryside estates, and eco-friendly wellness retreats across India.',
    rating: 4.7,
    specialties: ['Historical Estates', 'Green Buildings', 'Vacation Homes'],
    isOnline: true,
    listingCount: 4
  }
];

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'SHL-99238',
    name: 'The Olive Grove Estate',
    price: 124500000,
    currency: 'INR',
    location: 'Sector 45, DLF Phase V',
    address: 'Sector 45, DLF Phase V, Gurugram, Haryana, India',
    bedrooms: 4,
    bathrooms: 5,
    sqft: 4200,
    facing: 'East',
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6191dae10c?auto=format&fit=crop&q=80&w=1200',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687940-4e2a09cf159d?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf1591?auto=format&fit=crop&q=80&w=300'
    ],
    status: 'Ready to Move',
    verified: true,
    category: 'Estate',
    agentId: 'agent-1',
    featured: true,
    amenities: ['Private Infinity Pool', 'Sub-Zero & Wolf Kitchen', 'Integrated Home Automation', 'Solar Microgrid Backup', '24/7 Gated Security', 'Wine Cellar'],
    description: 'Embodying natural elegance, The Olive Grove Estate seamlessly marries modern architecture with raw earth aesthetics. Centered around a meticulously preserved olive tree courtyard, this luxurious residence features sweeping double-height glass panels, premium natural Italian marble cladding, and premium fixtures. Perfectly located in the heart of Sector 45, Gurugram, it offers unparalleled privacy while being highly connected.',
    yearBuilt: 2024,
    views: 1420
  },
  {
    id: 'SHL-10842',
    name: 'Sandalwood Sanctuary Villa',
    price: 87500000,
    currency: 'INR',
    location: 'Sohna Road Expressway',
    address: 'Sandalwood Enclave, Sohna Road Expressway, Gurugram, Haryana',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5100,
    facing: 'North-East',
    mainImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200',
    galleryImages: [
      'https://images.unsplash.com/photo-1613977257592-4871e5fbe7c5?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=300'
    ],
    status: 'Ready to Move',
    verified: true,
    category: 'Villa',
    agentId: 'agent-3',
    featured: true,
    amenities: ['Landscaped Zen Garden', 'Home Theatre room', 'EV Charging Station', 'Rainwater Harvesting', 'Private Gym', 'Steam & Sauna Suite'],
    description: 'A masterpiece of sustainable architecture, the Sandalwood Sanctuary Villa offers a refreshing respite from metropolitan life. Constructed with earth-toned materials, breathable brick design, and boasting massive skylights that flood the living spaces with dynamic natural lighting.',
    yearBuilt: 2025,
    views: 980
  },
  {
    id: 'SHL-30491',
    name: 'The Terraces Sky Penthouse',
    price: 154000000,
    currency: 'INR',
    location: 'Golf Course Road',
    address: 'Aurelia Towers, Golf Course Road, Sector 54, Gurugram',
    bedrooms: 3,
    bathrooms: 4,
    sqft: 3800,
    facing: 'West',
    mainImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
    galleryImages: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=300'
    ],
    status: 'Newly Launched',
    verified: true,
    category: 'Penthouse',
    agentId: 'agent-2',
    featured: true,
    amenities: ['Wrap-around Viewing Deck', 'Panoramic Skyline Views', 'Dedicated Concierge', 'Private Lift Lobby', 'Jacuzzi with skyline view', 'State-of-the-art HVAC'],
    description: 'Commanding the top two levels of Aurelia Towers, this stunning penthouse combines natural wooden finishes with minimalist industrial tones. Floor-to-ceiling glass offers unobstructed, breathtaking views of the Aravalli hills and the sparkling skyline of Gurugram.',
    yearBuilt: 2026,
    views: 1850
  },
  {
    id: 'SHL-84729',
    name: 'Clay & Cedar Meadow Estate',
    price: 62000000,
    currency: 'INR',
    location: 'Aravalli Retreat Hills',
    address: 'Gated Sector 2, Aravalli Country Club Road, Gurugram',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3500,
    facing: 'South',
    mainImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1200',
    galleryImages: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=300'
    ],
    status: 'Under Construction',
    verified: false,
    category: 'Estate',
    agentId: 'agent-1',
    featured: false,
    amenities: ['Organic Farming Patch', 'Stables Access', 'Reclaimed Teak Flooring', 'Natural Water Reservoir', 'Geothermal Cooling'],
    description: 'An architectural design celebrating organic design, this rustic yet highly modern country estate integrates timber framing with terracotta facades. Set in a sweeping, secure community with absolute natural surrounding views.',
    yearBuilt: 2027,
    views: 450
  },
  {
    id: 'SHL-44910',
    name: 'The Ochre Stone Apartment',
    price: 34500000,
    currency: 'INR',
    location: 'Sector 67 Prime',
    address: 'Amber Blocks, Sector 67 Prime, Gurugram',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1850,
    facing: 'East',
    mainImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
    galleryImages: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=300'
    ],
    status: 'Ready to Move',
    verified: true,
    category: 'Apartment',
    agentId: 'agent-2',
    featured: false,
    amenities: ['Equipped Club House', 'Double Glazed Windows', 'Power Backup', 'Designated Underground Parking', 'Badminton Courts'],
    description: 'Offering maximum functional density and curated interior design. The Ochre Stone Apartment combines terracotta color accents, earthy textures, and highly efficient storage designs suited for contemporary city dwellers.',
    yearBuilt: 2023,
    views: 710
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Rise of Earth & Stone: Curating Natural Tones in Luxury Real Estate',
    category: 'Interior Architecture',
    excerpt: 'Explore how top-tier architects are utilizing earthy pigments, warm clays, and organic building materials to establish soothing luxury environments.',
    content: `The intersection of high-end luxury and organic design is defining the current decade of residential masterpieces. Homeowners are increasingly steering away from stark, sterile clinical whites in favor of what design circles call the "Warm Cocoon" or "Natural Tones" aesthetic.

By pairing muted sage olives (#5A5A40) with sandy creams (#F9F7F2) and raw timber finishes, contemporary spaces achieve a remarkable calming effect. Furthermore, the selection of raw textured materials—such as unpolished travertine, rustic sandstone, and reclaimed teak wood—not only offers exceptional sensory feedback but also tells an ancestral architectural story. 

These organic elements are highly robust and adapt beautifully to varying daily sunlight cycles. In this feature, we delve into three distinct techniques for incorporating stone accents, warm clays, and earthy hues into double-height foyers and living rooms to establish an environment that feels grounded, authentic, and spectacularly elegant.`,
    readTime: '5 min read',
    date: 'June 25, 2026',
    author: 'Vikram Malhotra',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=600',
    tags: ['Earthy Design', 'Architecture', 'Elegance']
  },
  {
    id: 'blog-2',
    title: 'Why DLF Phase V Remains Gurugram\'s Most Prestigious Living Corridor',
    category: 'Market Insights',
    excerpt: 'An analytical deep dive into real estate appreciation trends, multi-modal connectivity, and structural growth drivers near Sector 45.',
    content: `When analyzing luxury real estate in Northern India, few addresses command the financial stability, premium appreciation, and physical security of DLF Phase V in Gurugram.

Over the past seven quarters, properties in this micro-market have sustained a year-on-year capital appreciation of 14.5%, insulated heavily against global macroeconomic shifts. Our research indicates that this premium rating stems from three foundational pillars:
1. Complete Gated Infrastructure: Unmatched safety protocols, private fire stations, and continuous power microgrids.
2. Premium Community Density: High-profile resident demography driving premium retail, top-tier international schooling, and ultra-luxury healthcare in near proximity.
3. Rapid Expressway Access: The seamless connection to major highways enables executives to pivot between commercial offices and peaceful home sanctuaries with ease.

For high-net-worth investors, an investment in estates like The Olive Grove is not merely a lifestyle choice—it represents a highly secure capital shield.`,
    readTime: '7 min read',
    date: 'June 18, 2026',
    author: 'Ananya Roy',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600',
    tags: ['Gurugram Real Estate', 'Luxury Investment', 'Market Analysis']
  },
  {
    id: 'blog-3',
    title: 'The Sustainable Estate: Integrating Solar Off-Grids and Water Harvesting',
    category: 'Green Living',
    excerpt: 'Practical guides on how sustainable systems raise long-term valuation of luxury properties.',
    content: `Ecological responsibility and private luxury are no longer mutually exclusive. In fact, sustainable design has become the premium badge for high-end properties.

Contemporary luxury estates are shifting towards complete self-reliance. Implementing a state-of-the-art solar microgrid system paired with battery backups doesn't just lower greenhouse emission footprints—it guarantees uninterrupted comfort. Similarly, massive sub-surface rainwater harvesting grids, integrated with multi-stage graywater filtration systems, protect properties against summer utility shortages while keeping expansive lawns perfectly green.

We explore how smart green features increase buyer demand by over 22% and secure significant future-proofing advantages for multi-generational families.`,
    readTime: '6 min read',
    date: 'June 10, 2026',
    author: 'Kabir Mehta',
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=600',
    tags: ['Sustainable Living', 'Eco-Luxury', 'Solar Energy']
  }
];

export const INITIAL_INQUIRIES = [
  {
    id: 'inquiry-1',
    propertyId: 'SHL-99238',
    propertyName: 'The Olive Grove Estate',
    fullName: 'Rohan Deshmukh',
    email: 'rohan.d@yahoo.com',
    phone: '+91 99988 77766',
    preferredDate: '2026-07-05',
    message: 'Extremely interested in scheduling a private afternoon tour of the estate. Please contact me to coordinate credentials and gate access.',
    status: 'pending',
    agentId: 'agent-1',
    createdAt: '2026-06-29T14:30:00Z'
  },
  {
    id: 'inquiry-2',
    propertyId: 'SHL-30491',
    propertyName: 'The Terraces Sky Penthouse',
    fullName: 'Dr. Meera Sen',
    email: 'meerasen@gmail.com',
    phone: '+91 98111 22233',
    preferredDate: '2026-07-02',
    message: 'Would like to inquire if there is direct elevator access into the private vestibule of the Penthouse, and what the parking arrangements are for guests.',
    status: 'scheduled',
    agentId: 'agent-2',
    createdAt: '2026-06-30T03:15:00Z'
  },
  {
    id: 'inquiry-3',
    propertyName: 'General Consultation',
    fullName: 'Devansh Kapur',
    email: 'devansh@kapurholdings.com',
    phone: '+91 91234 56789',
    preferredDate: '2026-07-10',
    message: 'We are looking to acquire a portfolio of premium commercial-convertible villas in Sector 45 or 54. Looking to speak with Vikram directly.',
    status: 'contacted',
    agentId: 'agent-1',
    createdAt: '2026-06-28T09:00:00Z'
  }
];
