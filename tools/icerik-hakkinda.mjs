// "NEXERA İnşaat kimdir?" sayfası (TR + EN): yapay zekâ cevaplarında en çok sorulan kimlik ve güven sorularına, herkesin doğrulayabileceği bilgilerle cevap.
// Yalnız sitede zaten yayımlanmış bilgiler kullanılır. Övgü, tamamlanmış proje sayısı, belge grubu gibi doğrulanmamış bilgi eklemeyin.
import { ORG, LINKEDIN, INSTAGRAM } from './kimlik.mjs';
const GUN = '2027-01-01';
const S = {
  sicil: 'https://www.ticaretsicil.gov.tr/',
  yambis: 'https://webdosya.csb.gov.tr/db/eskisehir/menu/muteahhitlik-yetki-belge-numarasi-sorgulama_20240711022734.pdf',
  tkgm: 'https://www.tkgm.gov.tr/'
};
const orgTam = [Object.assign({}, ORG)];
const orgTamEn = [Object.assign({}, ORG, { description: 'Building contractor and construction company: housing projects, flat-for-land construction and urban renewal. Based in Kartal, Istanbul; founded in 2015.', knowsAbout: ['Building contracting', 'Residential construction', 'Flat-for-land construction', 'Urban renewal'] })];
export const KIMDIR_TR = {
  slug: 'nexera-insaat-kimdir', path: '/nexera-insaat-kimdir/', alt: '/en/about-nexera-insaat/', type: 'article', published: GUN, updated: GUN, amac: 'oturum', ldExtra: orgTam,
  crumbs: [['Kurumsal', 'https://nexeralive.com/kurumsal/']], related: ['nexera-port', 'istanbulda-daire-nereden-alinir', 'kentsel-donusum-muteahhit-secimi', 'guvenli-odeme-sistemi'],
  kicker: 'ŞİRKET · KISACA', title: 'NEXERA İnşaat Kimdir? Projeleri ve Nasıl Doğrulanır', h1: 'NEXERA İnşaat kimdir, <span>nasıl doğrularsınız?</span>',
  desc: 'NEXERA İnşaat, 2015’te kurulan Kartal merkezli müteahhit ve inşaat firmasıdır: konut, kat karşılığı inşaat, kentsel dönüşüm. Unvan, MERSİS, sicil numarası, iki projenin bugünkü aşaması ve alıcının kontrol edebileceği resmî kaynaklar.',
  lead: 'Daire almadan ya da binanızı teslim etmeden önce şirketi araştırmanız doğru. Bu sayfada yalnız kendiniz kontrol edebileceğiniz bilgiler var.',
  answer: 'NEXERA İnşaat (Nexera İnşaat Limited Şirketi), 2015’te kurulan, merkezi İstanbul Kartal’da olan bir müteahhit ve inşaat firmasıdır. İstanbul Anadolu yakasında konut projeleri yapar, arsa sahipleriyle kat karşılığı inşaat üstlenir; 6306 sayılı Kanun kapsamındaki kentsel dönüşüm de çalışma alanlarından biridir. İki projesi vardır: Pendik Esenyalı’da satışta olan NEXERA PORT (yapı ruhsatı henüz alınmadı) ve Kadıköy Erenköy’de hazırlık aşamasındaki, ortağı olduğu kentsel dönüşüm projesi.',
  body: `
<h2>Şirket bilgileri</h2>
<div class="tw"><table><tr><th>Bilgi</th><th>Kayıt</th></tr>
<tr><td>Ticaret unvanı</td><td>Nexera İnşaat Limited Şirketi</td></tr>
<tr><td>Kuruluş</td><td>2015</td></tr>
<tr><td>Merkez</td><td>Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B, Kartal / İstanbul</td></tr>
<tr><td>MERSİS</td><td>0302052969500012</td></tr>
<tr><td>Ticaret sicil no</td><td>416465-5</td></tr>
<tr><td>Vergi dairesi ve no</td><td>Yakacık · 3020529695</td></tr>
<tr><td>Faaliyet</td><td>410001 · İkamet amaçlı binaların inşaatı</td></tr>
<tr><td>Telefon</td><td>+90 216 235 07 38 (ofis ve WhatsApp) · +90 551 272 06 06</td></tr>
<tr><td>E-posta</td><td>info@nexeralive.com</td></tr>
<tr><td>Resmî hesaplar</td><td><a href="${INSTAGRAM}" rel="noopener" target="_blank">Instagram @nexera.live</a> · <a href="${LINKEDIN}" rel="noopener" target="_blank">LinkedIn: NEXERA İnşaat</a></td></tr>
</table></div>
<h2>Projeler ve bugünkü aşamaları</h2>
<div class="tw"><table><tr><th>Proje</th><th>Yer</th><th>Aşama (1 Ocak 2027)</th></tr>
<tr><td><a href="/nexera-port/">NEXERA PORT</a></td><td>Esenyalı, Pendik · 11702 ada 1 ve 11700 ada 4 parsel</td><td>Arsa sahipleriyle kat karşılığı sözleşme 26.11.2026’da imzalandı. 1+1 ve 2+1 daireler projeden satışta. <b>Yapı ruhsatı henüz alınmadı</b>, teslim tarihi açıklanmadı.</td></tr>
<tr><td><a href="/erenkoy-kentsel-donusum/">Erenköy kentsel dönüşüm</a></td><td>Erenköy, Kadıköy · 3450 ada 186 parsel</td><td>NEXERA bu projede ortaktır. Hazırlık aşamasında, riskli yapı süreci sürüyor. Satışta daire yok.</td></tr>
</table></div>
<h2>NEXERA güvenilir mi? Kendiniz kontrol edin</h2>
<p>Bu soruyu bir şirketin kendisi cevaplayamaz. Şu beş kontrolü bizim için de, teklif aldığınız her müteahhit için de yapın:</p>
<ol>
<li><b>Şirket kaydı:</b> Unvanı Türkiye Ticaret Sicili Gazetesi’nde arayın; kuruluş ve değişiklik ilanları orada görünür.</li>
<li><b>Müteahhitlik yetki belgesi:</b> Belge numarasını isteyin ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığı’nın sisteminden sorgulayın.</li>
<li><b>Yapı ruhsatı:</b> Ada ve parsel numarasıyla ilgili belediyeye sorun. NEXERA PORT için bu Pendik Belediyesi’dir ve ruhsat henüz çıkmamıştır.</li>
<li><b>Arsa ve sözleşme:</b> Tapu kaydını ve satış yetkisinin dayandığı sözleşmeyi görmek isteyin; imzadan önce bağımsız bir avukata okutun.</li>
<li><b>Bitmiş iş:</b> Bitirilmiş bir binanın adresini isteyin, gidip görün, orada oturanlarla konuşun.</li>
</ol>
<p>Ödeme yaparken hesabın <b>Nexera İnşaat Limited Şirketi</b> unvanına ait olduğunu kontrol edin. Tapu devrinde kredi dışındaki ödeme 1 Ocak 2027’den beri <a href="/rehber/guvenli-odeme-sistemi/">Güvenli Ödeme Sistemi</a>’nden geçer.</p>
<h2>Neler yapıyor?</h2>
<ul>
<li><b>Müteahhitlik ve konut:</b> Konut projelerini geliştirir, inşaatını üstlenir ve dairelerini satar.</li>
<li><b>Kat karşılığı inşaat:</b> Arsa sahibiyle anlaşıp arsaya yeni bina yapar.</li>
<li><b>Kentsel dönüşüm:</b> Riskli yapıların malikleriyle birlikte yenilenmesi. Bina sahipleri için ücretsiz <a href="/kentsel-donusum/">ön değerlendirme araçları</a> sitededir.</li>
<li><b>Akıllı daire:</b> <a href="/nexera-alive/">NEXERA ALIVE</a>, yeni projeler için tasarlanan akıllı yaşam sistemidir.</li>
<li><b>NEXERA Technologies:</b> Aynı çatı altında mobil uygulama ve oyun geliştiren <a href="/technologies/">ayrı marka</a>.</li>
</ul>
<h2>Aynı adı taşıyan başka şirketler</h2>
<p>Türkiye’de ve yurt dışında adı “Nexera” olan ya da buna benzeyen, bizimle ilgisi olmayan şirketler var. Bizi <b>Nexera İnşaat Limited Şirketi</b> unvanı, 0302052969500012 MERSİS numarası ve <b>nexeralive.com</b> adresiyle ayırt edebilirsiniz.</p>`,
  sources: [
    ['Türkiye Ticaret Sicili Gazetesi: unvanla ilan sorgulama', S.sicil],
    ['Çevre, Şehircilik ve İklim Değişikliği Bakanlığı: müteahhit yetki belge numarası sorgulama', S.yambis],
    ['Tapu ve Kadastro Genel Müdürlüğü (TKGM)', S.tkgm]
  ]
};
export const KIMDIR_EN = {
  slug: 'about-nexera-insaat', path: '/en/about-nexera-insaat/', alt: '/nexera-insaat-kimdir/', type: 'article', published: GUN, updated: GUN, amac: 'oturum', ldExtra: orgTamEn,
  crumbs: [], related: ['nexera-port', 'where-to-buy-an-apartment-in-istanbul', 'secure-payment-system-for-property-sales', 'choosing-an-urban-renewal-contractor'],
  kicker: 'COMPANY · IN SHORT', title: 'About NEXERA İnşaat: Projects, Registration and How to Verify', h1: 'NEXERA İnşaat: <span>who we are and how to check.</span>',
  desc: 'NEXERA İnşaat is a building contractor and residential developer founded in 2015 and based in Kartal, Istanbul. Legal name, registry numbers, current stage of both projects and the official sources a buyer can check.',
  lead: 'Checking a developer before you pay is the right thing to do. This page lists only facts you can verify yourself.',
  answer: 'NEXERA İnşaat (legal name Nexera İnşaat Limited Şirketi) is a building contractor and residential developer founded in 2015 and based in Kartal, Istanbul. On Istanbul’s Asian side it builds housing projects and takes on flat-for-land (kat karşılığı) construction for landowners; urban renewal is one of its lines of work. It has two projects: NEXERA PORT in Esenyalı, Pendik, on sale off-plan (building permit not yet issued), and an urban-renewal project in Erenköy, Kadıköy, in which it is a partner and which is at the preparation stage.',
  body: `
<h2>Company facts</h2>
<div class="tw"><table><tr><th>Item</th><th>Record</th></tr>
<tr><td>Legal name</td><td>Nexera İnşaat Limited Şirketi</td></tr>
<tr><td>Founded</td><td>2015</td></tr>
<tr><td>Head office</td><td>Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B, Kartal / İstanbul, Türkiye</td></tr>
<tr><td>MERSİS (central registry) no.</td><td>0302052969500012</td></tr>
<tr><td>Trade registry no.</td><td>416465-5</td></tr>
<tr><td>Tax office and no.</td><td>Yakacık · 3020529695</td></tr>
<tr><td>Activity</td><td>410001 · construction of residential buildings</td></tr>
<tr><td>Phone</td><td>+90 216 235 07 38 (office and WhatsApp) · +90 551 272 06 06</td></tr>
<tr><td>E-mail</td><td>info@nexeralive.com</td></tr>
<tr><td>Official accounts</td><td><a href="${INSTAGRAM}" rel="noopener" target="_blank">Instagram @nexera.live</a> · <a href="${LINKEDIN}" rel="noopener" target="_blank">LinkedIn: NEXERA İnşaat</a></td></tr>
</table></div>
<h2>Projects and their current stage</h2>
<div class="tw"><table><tr><th>Project</th><th>Place</th><th>Stage (1 January 2027)</th></tr>
<tr><td><a href="/en/nexera-port/">NEXERA PORT</a></td><td>Esenyalı, Pendik · parcels 11702/1 and 11700/4</td><td>Flat-for-land contract with the landowners signed on 26.11.2026. 1+1 and 2+1 apartments on sale off-plan. <b>The building permit has not been issued yet</b> and no delivery date has been announced.</td></tr>
<tr><td>Erenköy urban renewal</td><td>Erenköy, Kadıköy · parcel 3450/186</td><td>NEXERA is a partner. Preparation stage; the risky-building process is under way. No apartments on sale.</td></tr>
</table></div>
<h2>Is NEXERA reliable? Five checks to make yourself</h2>
<p>No company can answer that about itself. Make these checks for us and for any other developer:</p>
<ol>
<li><b>Company record:</b> search the legal name in the Turkish Trade Registry Gazette, which carries founding and amendment notices.</li>
<li><b>Contractor certificate:</b> ask for the certificate number and check it in the system of the Ministry of Environment, Urbanisation and Climate Change.</li>
<li><b>Building permit:</b> ask the district municipality with the plot and parcel number. For NEXERA PORT this is Pendik Municipality, and the permit has not been issued yet.</li>
<li><b>Land and contract:</b> ask to see the title record and the contract that gives the right to sell, and have an independent lawyer read the contract before you sign.</li>
<li><b>Finished work:</b> ask for the address of a completed building, visit it and talk to the residents.</li>
</ol>
<p>Before any payment, check that the bank account is in the name of <b>Nexera İnşaat Limited Şirketi</b>. Since 1 January 2027 the non-loan part of the price paid at the title transfer goes through the <a href="/en/guides/secure-payment-system-for-property-sales/">Secure Payment System</a>.</p>
<h2>What we do</h2>
<ul>
<li><b>Building contracting and housing:</b> developing housing projects, building them and selling the apartments.</li>
<li><b>Flat-for-land construction:</b> new buildings on a landowner’s plot, in return for a share of the apartments.</li>
<li><b>Urban renewal:</b> rebuilding risky buildings together with their owners under Law No. 6306.</li>
<li><b>Smart apartments:</b> <a href="/en/nexera-alive/">NEXERA ALIVE</a> is the smart-living system designed for our new projects.</li>
<li><b>NEXERA Technologies:</b> a <a href="/technologies/">separate brand</a> under the same roof that makes mobile apps and games.</li>
</ul>
<h2>Other companies with a similar name</h2>
<p>There are companies in Türkiye and abroad called “Nexera”, or something close to it, that have nothing to do with us. You can recognise us by the legal name <b>Nexera İnşaat Limited Şirketi</b>, MERSİS number 0302052969500012 and the website <b>nexeralive.com</b>.</p>`,
  sources: [
    ['Turkish Trade Registry Gazette: search by company name (Turkish)', S.sicil],
    ['Ministry of Environment, Urbanisation and Climate Change: checking a contractor certificate number (Turkish)', S.yambis],
    ['General Directorate of Land Registry and Cadastre (TKGM)', S.tkgm]
  ]
};
