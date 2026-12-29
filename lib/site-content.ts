// Personal details confirmed by the founder in this conversation.
// Other biographical copy comes from the founder's supplied brief.
export const founder = {
  name: 'Oluwaseyi David',
  email: 'hello@oluwaseyidavid.com',
  bookingUrl: 'https://calendly.com/hello-oluwaseyidavid/30min',
  city: 'Lagos',
  country: 'Nigeria',
  role: 'Art Director',
  shortRole: 'Art director',
  siteUrl: 'https://oluwaseyidavid.com',
  portrait: { src: '/images/about/portrait.webp', alt: 'Oluwaseyi David on a terrace in a brown cap and a pale blue shirt, holding a red iced drink.', width: 1200, height: 1500 },
  portraitPlaceholder: '[PORTRAIT]',
  socialLinks: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/oluwaseydavid/' }] as { label: string; url: string }[],
};

export const navigation = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Musings', href: '/musings' },
  { label: 'CV', href: '/hire' },
  { label: 'Contact', href: '/contact' },
];

export const letsTalk = { label: 'Let’s talk', href: '/contact' };

export const content = {
  positioning:
    'I work out how a brand should look, then direct the images, type and motion that get it there.',
  description:
    'Art director in Lagos. I direct how brands, products and campaigns look, from the first idea to the finished work.',
  hero: {
    headline: 'You’ve put a lot into this.',
    emphasis: 'Let’s help people see it.',
    supporting: `I’m ${founder.name}, an art director in Lagos. I help founders clarify what they mean, express it properly and carry it across identity, digital and everything in between.`,
  },
  introduction: {
    headline: 'Sometimes the business is good, but people cannot see it yet.',
    body: 'The message is unclear. The identity says one thing. The website says another. Or the business has simply outgrown the version people still meet. That is usually where I come in.',
  },
  about: {
    introduction: `I’m ${founder.name}, an art director working from Lagos.`,
    paragraphs: [
      'You know your business from the inside. I bring a fresh pair of eyes, thoughtful questions and the care to understand what you’ve built before suggesting what should change.',
      'We agree on a direction together. Then I direct how it looks: the pictures, the type, the colour, the layout and the way it moves. I make the key pieces myself and bring in trusted specialists when we need them.',
    ],
    personal:
      'Away from the screen, I value good conversations, community, family, time alone and the kind of observation that usually becomes useful later.',
  },
  // The three disciplines of the practice.
  capabilities: [
    {
      title: 'Brand',
      body: 'Visual identity and guidelines, with the strategy, naming and words behind them.',
    },
    {
      title: 'Product',
      body: 'Product concepts, furniture, 3D and the images that show how something works.',
    },
    {
      title: 'Experience',
      body: 'Campaigns, films and motion, websites and digital experiences.',
    },
  ],
  // Three ways to work together, written as situations. No prices on the site.
  offers: [
    {
      id: 'art-direction',
      title: 'Art direction',
      situation: 'Our team needs an art director.',
      body: 'I set how a campaign, launch or website should look, make the key pieces and guide your team through the rest. For a single project or ongoing.',
      example: { label: 'See EVOQUE', href: '/work/evoque' },
      discipline: 'experience',
    },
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
  ],
  capabilityNote:
    'Some projects need everything. Others need one thing done well. I plan the work around what you need.',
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
      body: 'I make the key pieces and direct the rest, so it all looks like one brand. We look at the work together and refine it.',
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
