// NEXERA kurumsal kimlik: tüm sayfalarda aynı bilgiler (yapısal veri kaynağı). Doğrulanmamış bilgi eklemeyin.
export const SITE = 'https://nexeralive.com';
// Resmî hesaplar (LinkedIn şirket sayfası 1.1.2027'de açıldı)
export const INSTAGRAM = 'https://www.instagram.com/nexera.live/';
export const LINKEDIN = 'https://www.linkedin.com/company/nexera-insaat/';
export const ORG = {
  '@type': 'GeneralContractor', '@id': SITE + '/#nexera', name: 'NEXERA İnşaat', legalName: 'Nexera İnşaat Limited Şirketi',
  description: 'Müteahhit ve inşaat firması: konut projeleri, kat karşılığı inşaat ve kentsel dönüşüm. Merkez: Kartal, İstanbul. 2015’te kuruldu.',
  knowsAbout: ['Müteahhitlik', 'Konut inşaatı', 'Kat karşılığı inşaat', 'Kentsel dönüşüm'],
  url: SITE + '/insaat/', email: 'info@nexeralive.com', telephone: '+90 216 235 07 38', foundingDate: '2015', taxID: '3020529695',
  identifier: [{ '@type': 'PropertyValue', propertyID: 'MERSİS', value: '0302052969500012' }, { '@type': 'PropertyValue', propertyID: 'Ticaret Sicil No', value: '416465-5' }, { '@type': 'PropertyValue', propertyID: 'Vergi Dairesi', value: 'Yakacık' }],
  slogan: 'The next era lives here.', image: SITE + '/og.jpg', logo: SITE + '/og.jpg',
  address: { '@type': 'PostalAddress', streetAddress: 'Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B', addressLocality: 'Kartal', addressRegion: 'İstanbul', addressCountry: 'TR' },
  areaServed: { '@type': 'City', name: 'İstanbul' },
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: '+90 216 235 07 38', email: 'info@nexeralive.com', availableLanguage: ['tr', 'en'] }, { '@type': 'ContactPoint', contactType: 'sales', telephone: '+90 551 272 06 06', availableLanguage: ['tr', 'en'] }, { '@type': 'ContactPoint', contactType: 'sales', telephone: '+90 532 272 59 21' }],
  makesOffer: { '@id': SITE + '/port/#fiyat-listesi' },
  sameAs: [INSTAGRAM, LINKEDIN],
  knowsLanguage: ['tr', 'en']
};
export const WEBSITE = { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'NEXERA', inLanguage: ['tr-TR', 'en'], publisher: { '@id': SITE + '/#nexera' } };
