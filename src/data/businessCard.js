import { portraitVcfPhoto } from './cardPhoto.js';

export const businessCardConfig = {
  identity: {
    monogram: 'NP',
    firstName: 'Nirmal',
    lastName: 'Perera',
    fullName: 'Nirmal Perera',
    title: 'Independent Web Developer | Full-Stack Developer',
    vcfTitle: 'Independent Web Developer',
    tagline:
      'Building modern websites, custom software applications, and intelligent business solutions.',
    profileImage: '/Portrait.png',
    vcfPhoto: portraitVcfPhoto,
  },
  contact: {
    email: 'nirmalperera2509@gmail.com',
    phoneDisplay: '+94 75 890 8057',
    phoneHref: '+94758908057',
    businessUrl: 'https://nirmal.is-a.dev/business',
    businessPath: '/business',
    businessServicesPath: '/business/services',
    businessContactPath: '/business/contact',
    portfolioUrl: 'https://nirmal.is-a.dev',
    portfolioPath: '/',
    cardUrl: 'https://nirmal.is-a.dev/card',
    vcfFileName: 'Nirmal-Perera.vcf',
  },
  servicesSection: {
    heading: 'What I Do',
    description:
      'I help businesses and founders transform ideas into practical digital solutions through modern websites, custom software, automation, and design.',
    items: [
      {
        id: 'websites',
        title: 'Portfolio and Business Websites',
        icon: 'globe',
      },
      {
        id: 'software',
        title: 'Custom Software & Web Applications',
        icon: 'code',
      },
      {
        id: 'design',
        title: 'Social Media Design & Graphic Design',
        icon: 'pen',
      },
      {
        id: 'ai',
        title: 'AI-Powered Solutions',
        icon: 'bot',
      },
      {
        id: 'automation',
        title: 'Business Solutions & Automation',
        icon: 'workflow',
      },
      {
        id: 'cloud',
        title: 'Cloud Solutions & Integrations',
        icon: 'cloud',
      },
    ],
  },
  socialLinks: [
    {
      id: 'github',
      name: 'GitHub',
      href: 'https://github.com/nirmal-404',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nirmal-perera-65446b252/',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      href: 'https://web.facebook.com/manusha.perera.526/about',
    },
  ],
  footer: {
    copyright: '© 2026 Nirmal Perera',
    closingMessage: "Let's connect and build something great.",
  },
  seo: {
    title: 'Nirmal Perera | Digital Business Card',
    description:
      'Connect with Nirmal Perera, Independent Web Developer. Save contact details, explore freelance web services at /business, or visit his personal developer portfolio.',
    url: 'https://nirmal.is-a.dev/card',
    image: 'https://nirmal.is-a.dev/og-image.png',
  },
};
