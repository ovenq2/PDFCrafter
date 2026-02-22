/**
 * Site configuration
 */
export const siteConfig = {
  name: 'Param PDF',
  description: 'Kurumsal PDF araçları - Paramtech tarafından geliştirilmiştir. Tüm işlemler yerel ağınızda gerçekleşir, dosyalarınız dışarıya çıkmaz.',
  url: 'https://pdf.paramtech.local',
  ogImage: '/images/og-image.png',
  links: {
    github: '',
    twitter: '',
  },
  creator: 'Paramtech',
  keywords: [
    'PDF araçları',
    'PDF düzenleyici',
    'PDF birleştir',
    'PDF böl',
    'PDF sıkıştır',
    'PDF dönüştür',
    'kurumsal PDF araçları',
    'yerel PDF işleme',
    'güvenli PDF',
  ],
  // SEO-related settings
  seo: {
    titleTemplate: '%s | Param PDF',
    defaultTitle: 'Param PDF - Profesyonel PDF Araçları',
    twitterHandle: '',
    locale: 'tr_TR',
  },
};

/**
 * Navigation configuration
 */
export const navConfig = {
  mainNav: [
    { title: 'Home', href: '/' },
    { title: 'Tools', href: '/tools' },
    { title: 'About', href: '/about' },
    { title: 'FAQ', href: '/faq' },
  ],
  footerNav: [
    { title: 'Privacy', href: '/privacy' },
    { title: 'Terms', href: '/terms' },
    { title: 'Contact', href: '/contact' },
  ],
};
