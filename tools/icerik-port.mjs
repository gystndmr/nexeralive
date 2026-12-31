// NEXERA PORT tanıtım sayfaları (TR + EN). Tüm rakamlar www/port/index.html içindeki 22.11.2026 fiyat listesinden
// ve sayfa metinlerinden alınmıştır; liste değişirse bu dosyayı da güncelleyin. Teslim tarihi ve vatandaşlık uygunluğu YAZILMAZ.
import { ORG, SITE } from './kimlik.mjs';

const GUN = '2026-12-18';
const LISTE = '22.11.2026';
const URL_TR = SITE + '/nexera-port/', URL_EN = SITE + '/en/nexera-port/';
export const HRE_EXTRA = [['ar', SITE + '/ar/nexera-port/'], ['ru', SITE + '/ru/nexera-port/'], ['fa', SITE + '/fa/nexera-port/'], ['de', SITE + '/de/nexera-port/'], ['fr', SITE + '/fr/nexera-port/'], ['zh', SITE + '/zh/nexera-port/']];
export { ldPort };

const ldPort = (lang) => {
  const en = lang === 'en';
  const id = SITE + '/port/#nexera-port';
  return [
    { '@type': 'ApartmentComplex', '@id': id, name: 'NEXERA PORT', url: SITE + '/port/',
      description: en ? 'Residential project by NEXERA İnşaat in Esenyalı, Pendik (Istanbul, Asian side): two blocks (A: 8 floors, B: 5 floors), 1+1 and 2+1 apartments, one parking space per apartment.'
                      : 'NEXERA İnşaat’ın Pendik Esenyalı’daki konut projesi: iki blok (A Blok 8 kat, B Blok 5 kat), 1+1 ve 2+1 daireler, her daireye 1 araçlık otopark.',
      address: { '@type': 'PostalAddress', addressLocality: 'Pendik', addressRegion: 'İstanbul', addressCountry: 'TR', streetAddress: 'Esenyalı Mahallesi' },
      containedInPlace: { '@type': 'City', name: 'İstanbul' } },
    { '@type': 'AggregateOffer', '@id': SITE + '/port/#fiyat-listesi', url: SITE + '/port/', itemOffered: { '@id': id },
      priceCurrency: 'TRY', lowPrice: 3841200, highPrice: 7481300, offerCount: 101, validFrom: '2026-11-22',
      seller: { '@id': ORG['@id'] }, availability: 'https://schema.org/PreSale',
      description: en ? 'List prices from the 22.11.2026 price list, VAT included. Live availability: nexeralive.com/port. The building permit has not been issued yet.' : '22.11.2026 fiyat listesindeki liste fiyatları, KDV dahil. Güncel durum: nexeralive.com/port. Yapı ruhsatı henüz alınmamıştır.' }
  ];
};

const TABLO_TR = `<div class="tw"><table><tr><th>Blok</th><th>Daire tipi</th><th>Brüt alan</th><th>Liste fiyatı (KDV dahil)</th></tr>
<tr><td>A Blok (8 kat)</td><td>1+1</td><td>46–52 m²</td><td>3,98 – 4,64 milyon TL</td></tr>
<tr><td>A Blok (8 kat)</td><td>2+1</td><td>63–84 m²</td><td>5,46 – 7,48 milyon TL</td></tr>
<tr><td>B Blok (5 kat)</td><td>1+1</td><td>44 m²</td><td>3,84 – 4,08 milyon TL</td></tr>
<tr><td>B Blok (5 kat)</td><td>2+1</td><td>73–76 m²</td><td>6,37 – 6,84 milyon TL</td></tr>
</table></div>`;
const TABLO_EN = `<div class="tw"><table><tr><th>Block</th><th>Type</th><th>Gross area</th><th>List price (VAT incl.)</th></tr>
<tr><td>Block A (8 floors)</td><td>1+1 (one bedroom)</td><td>46–52 m²</td><td>TRY 3.98 – 4.64 million</td></tr>
<tr><td>Block A (8 floors)</td><td>2+1 (two bedrooms)</td><td>63–84 m²</td><td>TRY 5.46 – 7.48 million</td></tr>
<tr><td>Block B (5 floors)</td><td>1+1 (one bedroom)</td><td>44 m²</td><td>TRY 3.84 – 4.08 million</td></tr>
<tr><td>Block B (5 floors)</td><td>2+1 (two bedrooms)</td><td>73–76 m²</td><td>TRY 6.37 – 6.84 million</td></tr>
</table></div>`;

export const PORT_TR = {
  slug: 'nexera-port', path: '/nexera-port/', alt: '/en/nexera-port/', type: 'page', updated: GUN, amac: 'oturum', proje: 'port', hreExtra: HRE_EXTRA,
  crumbs: [['Projeler', 'https://nexeralive.com/projeler/']], related: ['yabancilar-konut-satin-alma', 'konut-alim-maliyetleri', 'projeden-mi-hazir-mi'],
  kicker: 'NEXERA PORT · PENDİK / ESENYALI', title: 'NEXERA PORT: Pendik Esenyalı’da Satılık 1+1 ve 2+1 Daireler', h1: 'NEXERA PORT: <span>Pendik Esenyalı’da satılık daireler.</span>',
  desc: `NEXERA PORT, NEXERA İnşaat’ın Pendik Esenyalı’daki konut projesi: A Blok 8 kat, B Blok 5 kat; 1+1 (44–52 m² brüt) ve 2+1 (63–84 m² brüt) daireler. ${LISTE} fiyat listesi KDV dahil 3,84–7,48 milyon TL; %50 peşinat ve 36, 24 veya 12 ay faizsiz taksit.`,
  lead: 'NEXERA PORT, İstanbul Anadolu yakasında, Pendik’in Esenyalı Mahallesi’nde NEXERA İnşaat’ın geliştirdiği iki bloklu konut projesidir. Daireler satıştadır; daireyi bina şeması üzerinden seçip fiyatını ve ödeme planını <a href="/port/">nexeralive.com/port</a> sayfasında Türkçe, İngilizce, Arapça, Rusça, Farsça, Almanca, Fransızca ve Çince görebilirsiniz.',
  answer: `NEXERA PORT, Pendik Esenyalı’da NEXERA İnşaat’ın satıştaki konut projesidir. ${LISTE} fiyat listesinde iki blokta 101 daire yer alır, 2’si rezervedir: 1+1 daireler 44–52 m² brüt, 2+1 daireler 63–84 m² brüt; liste fiyatları KDV dahil 3,84–7,48 milyon TL. Ödeme: %50 peşinat ve kalanı 36, 24 veya 12 ay faizsiz taksit; peşin ödemede %20 indirim. Yapı ruhsatı henüz alınmamıştır. Güncel durum ve daire seçimi: nexeralive.com/port.`,
  ldExtra: ldPort('tr'),
  body: `
<h2>Proje özeti</h2>
<ul>
<li><b>Konum:</b> Esenyalı Mahallesi, Pendik / İstanbul (Anadolu yakası).</li>
<li><b>Bloklar:</b> A Blok 8 kat, B Blok 5 kat. Bodrum katta otopark ve sığınak; her daireye 1 araçlık otopark.</li>
<li><b>Daire tipleri:</b> 1+1 ve 2+1. Cephe seçenekleri: bahçe, yol, havaalanı tarafı ve köşe daireler.</li>
<li><b>Geliştiren ve yapan:</b> NEXERA İnşaat (Nexera İnşaat Limited Şirketi, 2015’ten beri İstanbul).</li>
<li><b>Yapı ruhsatı:</b> Projenin yapı ruhsatı henüz alınmamıştır. Sözleşme ve ödeme koşullarını imzadan önce bağımsız bir avukatla inceleyin; güncel durumu bize sorun.</li>
</ul>
<h2>Fiyat aralıkları (${LISTE} fiyat listesi)</h2>
${TABLO_TR}
<p>Kat yükseldikçe metrekare fiyatı artar. Daire bazında fiyat, cephe ve kat bilgisi; hangi dairelerin opsiyonlu veya satılmış olduğu <a href="/port/">daire seçim sayfasında</a> güncel olarak gösterilir. Dolar karşılıkları o günün kuruyla yalnız bilgi amaçlı hesaplanır.</p>
<h2>Ödeme seçenekleri</h2>
<ul>
<li><b>Peşin:</b> liste fiyatı üzerinden %20 indirim.</li>
<li><b>Vadeli:</b> %50 peşinat; kalan tutar 36, 24 veya 12 ay, <b>faizsiz</b>. Kalan tutara faiz ya da vade farkı eklenmez; taksitlerin toplamı kalan tutara eşittir. TL taksitler eşit değildir, 6 ayda bir kademeli artar (ilk aylar düşük, son aylar yüksek); her taksit ödeme planında yazılıdır.</li>
<li><b>Kapora:</b> daire fiyatının %5’i; peşinattan düşülür.</li>
<li>Tapu harcı, noter ve abonelik giderleri alıcıya aittir. Toplam alım maliyetini <a href="/rehber/konut-alim-maliyetleri/">bu rehberde</a> anlatıyoruz.</li>
</ul>
<h2>Yabancı alıcılar ve vatandaşlık</h2>
<p>Yabancı uyruklu alıcılar da NEXERA PORT’tan daire alabilir; fiyat listesi ve ödeme planları İngilizce, Arapça ve Rusça da hazırdır. Bir dairenin gayrimenkul yoluyla vatandaşlık başvurusuna uygun olup olmadığı; ekspertiz değeri, ödemenin şekli ve tapudaki şerh gibi resmî koşullara bağlıdır ve her alım için ayrıca incelenir. <b>Uygunluk için bize sorun.</b> NEXERA bir hukuk bürosu veya vatandaşlık danışmanı değildir; resmî kurallar için <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">Tapu ve Kadastro Genel Müdürlüğü</a> ve <a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü</a> sayfalarına, kişisel durumunuz için bağımsız bir avukata başvurun.</p>
<h2>Belgeler</h2>
<ul>
<li><a href="/port/pdf/NEXERA_PORT_Satis_Semasi.pdf">Satış şeması (PDF)</a></li>
<li><a href="/port/pdf/NEXERA_PORT_Fiyat_Listesi.pdf">Fiyat listesi (PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Odeme_Planlari.pdf">Ödeme planları (PDF)</a></li>
</ul>
<p class="note">Fiyatlar ${LISTE} tarihli listedendir ve KDV dahildir. Görseller ve şema temsilîdir; mimari proje ile kesinleşir. NEXERA fiyat ve koşulları değiştirme hakkını saklı tutar. Teslim tarihi bu sayfada belirtilmemiştir; güncel bilgi için bize sorun. Bu sayfa kazanç veya değer artışı vaadi içermez.</p>
<p>Bilgi ve randevu: <a href="tel:+905512720606">+90 551 272 06 06</a> · <a href="tel:+905322725921">+90 532 272 59 21</a> (telefon ve WhatsApp) · <a href="mailto:info@nexeralive.com">info@nexeralive.com</a></p>`
};

export const PORT_EN = {
  slug: 'nexera-port', path: '/en/nexera-port/', alt: '/nexera-port/', type: 'page', updated: GUN, amac: 'oturum', proje: 'port', hreExtra: HRE_EXTRA,
  crumbs: [], related: ['buying-property-in-turkey-as-a-foreigner', 'total-cost-of-buying-property-in-turkey', 'title-deed-checklist'],
  kicker: 'NEXERA PORT · PENDIK / ESENYALI · ISTANBUL', title: 'NEXERA PORT: Apartments for Sale in Pendik, Istanbul', h1: 'NEXERA PORT: <span>apartments for sale in Pendik, Istanbul.</span>',
  desc: `NEXERA PORT is NEXERA İnşaat’s residential project in Esenyalı, Pendik (Istanbul, Asian side): Block A (8 floors) and Block B (5 floors), 1+1 and 2+1 apartments of 44–84 m² gross. ${LISTE} list prices TRY 3.84–7.48 million incl. VAT; 50% down payment and 36, 24 or 12 months interest-free.`,
  lead: 'NEXERA PORT is a two-block residential project developed by NEXERA İnşaat in the Esenyalı neighbourhood of Pendik, on Istanbul’s Asian side. Apartments are on sale: choose a unit on the building plan and see its price and payment plan at <a href="/port/#en">nexeralive.com/port</a>, available in English, Turkish, Arabic, Russian, Persian, German, French and Chinese.',
  answer: `NEXERA PORT is NEXERA İnşaat’s residential project on sale in Esenyalı, Pendik, Istanbul. The ${LISTE} price list covers 101 apartments in two blocks, 2 of them reserved: one-bedroom (1+1) units of 44–52 m² gross and two-bedroom (2+1) units of 63–84 m² gross, at list prices of TRY 3.84–7.48 million including VAT. Payment: 50% down and the rest over 36, 24 or 12 months interest-free, or 20% off for full cash payment. The building permit has not been issued yet. Live availability: nexeralive.com/port.`,
  ldExtra: ldPort('en'),
  body: `
<h2>At a glance</h2>
<ul>
<li><b>Location:</b> Esenyalı neighbourhood, Pendik, Istanbul (Asian side).</li>
<li><b>Blocks:</b> Block A with 8 floors, Block B with 5 floors. Basement car park and shelter; one parking space per apartment.</li>
<li><b>Apartment types:</b> 1+1 (one bedroom and living room) and 2+1 (two bedrooms and living room). Garden-, road- and airport-side units and corner units.</li>
<li><b>Developer and builder:</b> NEXERA İnşaat (Nexera İnşaat Limited Şirketi, Istanbul, since 2015).</li>
<li><b>Building permit:</b> the project’s building permit (yapı ruhsatı) has not been issued yet. Review the contract and payment terms with an independent lawyer before signing, and ask us for the current status.</li>
</ul>
<h2>Price ranges (${LISTE} price list)</h2>
${TABLO_EN}
<p>The price per m² rises with the floor. Unit-by-unit prices, floors and facades, and which units are reserved or sold, are shown live on the <a href="/port/#en">apartment selection page</a>. US-dollar amounts there use the day’s exchange rate and are for information only.</p>
<h2>Payment options</h2>
<ul>
<li><b>Cash:</b> 20% discount on the list price.</li>
<li><b>Instalments:</b> 50% down payment; the balance over 36, 24 or 12 months, <b>interest-free</b>. No interest or term charge is added to the balance: the instalments add up exactly to the remaining amount. Lira instalments are not equal; they step up every 6 months (lower at the start, higher at the end), and each one is shown in the payment plan.</li>
<li><b>Reservation deposit:</b> 5% of the price, deducted from the down payment.</li>
<li>Title-deed fee, notary and utility connection costs are paid by the buyer. See our guide to the <a href="/en/guides/total-cost-of-buying-property-in-turkey/">total cost of buying property in Türkiye</a>.</li>
</ul>
<h2>Foreign buyers and citizenship</h2>
<p>Foreign nationals can buy at NEXERA PORT; price lists and payment plans are available in English, Arabic and Russian. Whether a particular purchase can support an application for Turkish citizenship by real-estate investment depends on official conditions — such as the appraised value, how the payment is made and the annotation on the title deed — and is checked case by case. <b>Ask us about eligibility.</b> NEXERA is not a law firm or a citizenship consultancy; for the official rules see the <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">General Directorate of Land Registry and Cadastre</a> and the <a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">General Directorate of Population and Citizenship Affairs</a>, and work with an independent lawyer for your own case.</p>
<h2>Documents</h2>
<ul>
<li><a href="/port/pdf/NEXERA_PORT_Price_List_EN.pdf">Price list (English, PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_EN.pdf">Payment plans (English, PDF)</a></li>
<li>Arabic: <a href="/port/pdf/NEXERA_PORT_Price_List_AR.pdf">price list</a>, <a href="/port/pdf/NEXERA_PORT_Price_Plan_AR.pdf">payment plans</a> · Russian: <a href="/port/pdf/NEXERA_PORT_Price_List_RU.pdf">price list</a>, <a href="/port/pdf/NEXERA_PORT_Price_Plan_RU.pdf">payment plans</a></li>
</ul>
<p class="note">Prices are from the ${LISTE} list and include VAT. Visuals and the building plan are illustrative and are finalised with the architectural project. NEXERA reserves the right to change prices and terms. No delivery date is stated on this page; ask us for the current schedule. This page makes no promise of returns or value increase.</p>
<p>Information and viewings: <a href="tel:+905512720606">+90 551 272 06 06</a> · <a href="tel:+905322725921">+90 532 272 59 21</a> (phone and WhatsApp) · <a href="mailto:info@nexeralive.com">info@nexeralive.com</a></p>`
};
