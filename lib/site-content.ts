// Personal details confirmed by the founder in this conversation.
// Other biographical copy comes from the founder's supplied brief.
export const founder = {
  name: 'Oluwaseyi David',
  email: 'hello@oluwaseyidavid.com',
  bookingUrl: 'https://calendly.com/hello-oluwaseyidavid/30min',
  city: 'Lagos',
  country: 'Nigeria',
  role: 'Independent Designer and Creative Director',
  shortRole: 'Independent designer & creative director',
  siteUrl: 'https://oluwaseyidavid.com',
  portrait: { src: '/images/oluwaseyi-david.jpg', alt: 'Oluwaseyi David wearing a brown cap and a blue striped shirt.', width: 2581, height: 3936 },
  portraitPlaceholder: '[PORTRAIT]',
  socialLinks: [] as { label: string; url: string }[],
};

export const navigation = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Quieter routes, kept in the footer.
export const secondaryNavigation = [
  { label: 'For hiring teams', href: '/hire' },
  { label: 'Musings', href: '/musings' },
];

export const letsTalk = { label: 'Let’s talk', href: '/contact' };

export const content = {
  positioning:
    'I help growing businesses become easier to understand, trust and choose.',
  description:
    'Independent designer and creative director in Lagos. Brand strategy and identity, product design and visualisation, and digital experiences.',
  hero: {
    headline: 'You’ve put a lot into this.',
    emphasis: 'Let’s help people see it.',
    supporting: `I’m ${founder.name}, an independent designer and strategist in Lagos. I help founders clarify what they mean, express it properly and carry it across identity, digital and everything in between.`,
  },
  introduction: {
    headline: 'Sometimes the business is good, but people cannot see it yet.',
    body: 'The message is unclear. The identity says one thing. The website says another. Or the business has simply outgrown the version people still meet. That is usually where I come in.',
  },
  about: {
    introduction: `I’m ${founder.name}, an independent designer and strategist working from Lagos.`,
    paragraphs: [
      'You know your business from the inside. I bring a fresh pair of eyes, thoughtful questions and the care to understand what you’ve built before suggesting what should change.',
      'We work together to find a direction, then I turn it into an identity, website or experience that feels right for your business and the people you want to reach. I lead the work and bring in trusted specialists when we need them.',
    ],
    personal:
      'Away from the screen, I value good conversations, community, family, time alone and the kind of observation that usually becomes useful later.',
  },
  // The three disciplines of the practice.
  capabilities: [
    {
      title: 'Brand',
      body: 'Strategy, positioning, naming, verbal identity, visual identity and guidelines.',
    },
    {
      title: 'Product',
      body: 'Product concepts, industrial design explorations, furniture, 3D and product visualisation.',
    },
    {
      title: 'Experience',
      body: 'Websites, digital experiences, campaigns, motion and art direction.',
    },
  ],
  // Three ways to work together, written as situations. No prices on the site.
  offers: [
    {
      id: 'brand-development',
      title: 'Brand development',
      situation: 'Our business has changed.',
      body: 'I’ll work out what people already recognise, what’s getting in the way and what needs to change. You get a direction, an identity and guidelines your team can use.',
      example: { label: 'See the Schlepp rebrand', href: '/work/schlepp' },
      discipline: 'brand',
    },
    {
      id: 'product-launches',
      title: 'Product launches',
      situation: 'We need to show how this works.',
      body: 'I plan the sequence of images that introduces a product, from the first view to the detail that explains it. That can include packaging, 3D imagery or a launch page.',
      example: { label: 'Talk about a launch', href: '/contact' },
      discipline: 'object',
    },
    {
      id: 'creative-direction',
      title: 'Creative direction',
      situation: 'Our team needs a design lead.',
      body: 'I set the direction for a website or campaign, make the key pieces and work with your team as the rest takes shape. For a single project or ongoing.',
      example: { label: 'See EVOQUE', href: '/work/evoque' },
      discipline: 'experience',
    },
  ],
  capabilityNote:
    'Some projects need the complete system. Others need one important part to work much harder. I shape the scope around the problem.',
  approach: [
    {
      title: 'Talk it through.',
      body: 'I listen to where you are, what feels difficult and what you want people to understand.',
    },
    {
      title: 'Find the direction.',
      body: 'We agree on what matters and what the brand needs to say. You’ll know why we’re making each choice.',
    },
    {
      title: 'Make it real.',
      body: 'I turn the direction into words, an identity and the things you need. We look at the work together and refine it.',
    },
    {
      title: 'Put it to work.',
      body: 'You leave with the files and guidance to use the brand confidently, from your website to everyday communication.',
    },
  ],
  relationship: [
    'I ask before I prescribe.',
    'I explain why a decision matters.',
    'I prefer honest conversations to impressive presentations.',
    'I keep the next step clear.',
    'When a project needs another specialist, I build the right team around it.',
  ],
  contact: {
    headline: 'Tell me what you’re building.',
    body: 'You don’t need a perfect brief. Tell me what you’re building, what feels stuck, or what you’d like to do differently.',
    invitation:
      'A few lines about your business, what you need help with and any timing you have in mind are enough to start.',
    location:
      'Based in Lagos. Working with founders and teams wherever they are.',
  },
};
