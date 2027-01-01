// "İstanbul'da daire nereden alınır?" rehberi (TR + EN). Kendi projemizden söz edilen yerde bunun kendi projemiz olduğu açıkça yazılır.
// NEXERA PORT rakamları icerik-port.mjs ile aynı kaynaktan (22.11.2026 fiyat listesi). Yapı ruhsatı alınınca metni güncelleyin.
const GUN = '2027-01-01', YAYIN = '2026-12-18';
const S = {
  eids: 'https://ticaret.gov.tr/kurumsal-haberler/elektronik-ilan-dogrulama-sistemi-eids-yetki-dogrulama-uygulamasi-hayata-gecirildi',
  onod: 'https://ticaret.gov.tr/duyurular/on-odemeli-konut-satislari-hakkinda-yonetmelik-onemli-duzenlemeler-getiriyor',
  guv: 'https://ticaret.gov.tr/haberler/tasinmaz-satislarinda-guvenli-odeme-sistemi-1-ocak-2027-itibariyla-zorunlu-uygulamaya-aliniyor',
  yambis: 'https://webdosya.csb.gov.tr/db/eskisehir/menu/muteahhitlik-yetki-belge-numarasi-sorgulama_20240711022734.pdf',
  tkgm: 'https://www.tkgm.gov.tr/'
};
export const NEREDE_TR = {
  slug: 'istanbulda-daire-nereden-alinir', path: '/rehber/istanbulda-daire-nereden-alinir/', alt: '/en/guides/where-to-buy-an-apartment-in-istanbul/', type: 'article', published: YAYIN, updated: GUN, amac: 'oturum',
  crumbs: [['Rehberler', 'https://nexeralive.com/rehber/']], related: ['projeden-mi-hazir-mi', 'tapu-kontrol-listesi', 'konut-alim-maliyetleri', 'akilli-daire-rehberi'],
  kicker: 'REHBER · NEREDEN ALINIR', title: 'İstanbul’da Daire Nereden Alınır? Beş Yol ve Kontrol Listesi', h1: 'İstanbul’da daire <span>nereden alınır?</span>',
  desc: 'İstanbul’da daire almanın beş yolu: müteahhitten, emlak işletmesinden, ilan sitelerinden, doğrudan malikten ve kentsel dönüşüm projelerinden. Her birinin artısı, riski ve satıcıyı doğrulama adımları.',
  lead: 'İstanbul’da daire alırken ilk karar semt değil, kimden alacağınızdır. Aynı bütçeyle müteahhitten yeni daire, emlak işletmesinden hazır daire ya da doğrudan malikinden ikinci el alabilirsiniz; her yolun kontrolü farklıdır.',
  answer: 'İstanbul’da daire beş yoldan alınır: yeni projeyi yapan müteahhitten, yetki belgeli emlak işletmesinden, ilan siteleri üzerinden, doğrudan malikten veya kentsel dönüşümde müteahhide kalan dairelerden. Ödemeyi zamana yaymak isteyen için müteahhitten alım, hemen taşınmak isteyen için hazır daire uygundur. Hangi yolu seçerseniz seçin önce tapu kaydını, yapı ruhsatını veya iskânı ve satıcının yetkisini doğrulayın; ödemeyi tapuya bağlayın.',
  body: `
<h2>Beş yol yan yana</h2>
<div class="tw"><table><tr><th>Kimden</th><th>Kime uygun</th><th>Artısı</th><th>Dikkat edilecek</th></tr>
<tr><td>Müteahhitten (yeni proje)</td><td>Bekleyebilen, ödemeyi yaymak isteyen</td><td>Yeni bina, kat ve cephe seçimi, taksit imkânı, arada komisyon olmaması</td><td>Ruhsat, teslim tarihi, şartname, sözleşmenin şekli</td></tr>
<tr><td>Emlak işletmesinden</td><td>Semtte seçenek karşılaştırmak isteyen</td><td>Birden çok daireyi kısa sürede görmek</td><td>Yetki belgesi, hizmet bedeli, yazılı sözleşme</td></tr>
<tr><td>İlan sitelerinden</td><td>Fiyat araştıran</td><td>Geniş seçenek, fiyat karşılaştırma</td><td>İlanı verenin yetkisi, gerçek fotoğraf, “kaçırmayın” baskısı</td></tr>
<tr><td>Doğrudan malikten</td><td>İkinci el arayan</td><td>Aracısız pazarlık</td><td>Tapudaki takyidatlar, iskân, aidat borcu</td></tr>
<tr><td>Kentsel dönüşüm projesinden</td><td>Yerleşik semtte yeni bina isteyen</td><td>Kadıköy gibi dolu semtlerde yeni daire bulmanın başlıca yolu</td><td>Maliklerle anlaşmanın durumu, riskli yapı süreci, ruhsat</td></tr>
</table></div>
<h2>Satıcıyı nasıl doğrularsınız?</h2>
<ul>
<li><b>Müteahhit:</b> Şirketin tam unvanını ve yapı müteahhitliği yetki belge numarasını isteyin; numara Çevre, Şehircilik ve İklim Değişikliği Bakanlığı’nın sisteminden sorgulanabilir. Bitirdiği bir binayı gidip görün.</li>
<li><b>Emlak işletmesi:</b> Taşınmaz ticareti yetki belgesini sorun.</li>
<li><b>İlan:</b> Ticaret Bakanlığı’nın Elektronik İlan Doğrulama Sistemi (EİDS), ilanı verenin kimliğini ve yetkisini doğrular. Doğrulanmamış ilana kapora göndermeyin.</li>
<li><b>Malik:</b> Tapudaki ad ile kimliği karşılaştırın. Ayrıntılar <a href="/rehber/tapu-kontrol-listesi/">tapu kontrol listemizde</a>.</li>
</ul>
<h2>Müteahhitten alırken sorulacak yedi soru</h2>
<ol>
<li>Yapı ruhsatı alındı mı? Tarihi ve numarası nedir?</li>
<li>Arsa kimin; müteahhidin satış yetkisi hangi sözleşmeye dayanıyor?</li>
<li>Sözleşme noterde mi yapılacak, tapuya şerh edilecek mi?</li>
<li>Teslim tarihi ve gecikmede ne olacağı yazılı mı?</li>
<li>Fiyata KDV, otopark ve abonelikler dahil mi?</li>
<li>Taksitler sabit mi, artıyor mu? Artış nasıl hesaplanıyor?</li>
<li>Akıllı ev donanımı varsa hangi cihazlar şartnamede yazıyor?</li>
</ol>
<p>Ruhsatı çıkmamış bir projede sözleşme imzalamadan ve ödeme yapmadan önce bağımsız bir avukata danışın; ön ödemeli konut satışının kuralları Ticaret Bakanlığı’nın aşağıda bağlantısı verilen sayfasındadır.</p>
<h2>Hangi semt? Önce bütçe, sonra ulaşım</h2>
<p>Anadolu yakasında Kadıköy, Üsküdar ve Ataşehir merkeze yakın; Maltepe, Kartal, Pendik ve Tuzla sahil ve raylı hat boyunca uzanır. İşe gidiş süresini, en yakın raylı hat durağını ve binanın yaşını birlikte karşılaştırın. Semt ortalamalarına değil, aynı sokaktaki benzer dairelerin güncel fiyatlarına bakın.</p>
<h2>Ödemeyi nasıl güvenceye alırsınız?</h2>
<p><a href="/rehber/guvenli-odeme-sistemi/"><b>Taşınmaz Ticareti Güvenli Ödeme Sistemi</b></a>, satış bedelini tapu devri tamamlanana kadar havuz hesabında tutar ve 1 Ocak 2027’den beri zorunludur; banka kredisiyle ödenen kısım dışarıda kalır. Toplam bütçeyi hesaplarken tapu harcı, KDV ve diğer giderler için <a href="/rehber/konut-alim-maliyetleri/">maliyet rehberimizi</a> kullanın.</p>
<h2>NEXERA’dan daire almak</h2>
<p>Bu rehberi bir müteahhit olarak biz hazırladık; aşağıdaki bizim projemizdir. NEXERA İnşaat 2015’ten beri İstanbul’da çalışır. Satıştaki projemiz <a href="/nexera-port/"><b>NEXERA PORT</b></a>, Pendik Esenyalı’dadır:</p>
<ul>
<li>1+1 daireler 44–52 m² brüt, 2+1 daireler 63–84 m² brüt; her daireye 1 araçlık otopark.</li>
<li>22.11.2026 fiyat listesi: KDV dahil 3,84–7,48 milyon TL.</li>
<li>%50 peşinat, kalanı 36, 24 veya 12 ay faizsiz (faiz eklenmez, taksitlerin toplamı kalan tutara eşittir; TL taksitler 6 ayda bir kademeli artar); peşin ödemede %20 indirim.</li>
<li><b>Yapı ruhsatı henüz alınmamıştır</b> ve teslim tarihi açıklanmamıştır. Yukarıdaki yedi soruyu bize de sorun.</li>
</ul>
<p>Daireleri kat kat görmek için <a href="/port/">daire seçim sayfasını</a> açın. Kadıköy’de bina sahibiyseniz <a href="/kadikoy-kentsel-donusum/">Kadıköy’de kentsel dönüşüm</a> sayfamıza bakın.</p>`,
  sources: [
    ['Ticaret Bakanlığı — Elektronik İlan Doğrulama Sistemi (EİDS) yetki doğrulama', S.eids],
    ['Ticaret Bakanlığı — Ön ödemeli konut satışları', S.onod],
    ['Ticaret Bakanlığı — Taşınmaz satışlarında Güvenli Ödeme Sistemi', S.guv],
    ['Çevre, Şehircilik ve İklim Değişikliği Bakanlığı — Müteahhit yetki belge numarası sorgulama', S.yambis],
    ['Tapu ve Kadastro Genel Müdürlüğü (TKGM)', S.tkgm]
  ]
};
export const NEREDE_EN = {
  slug: 'where-to-buy-an-apartment-in-istanbul', path: '/en/guides/where-to-buy-an-apartment-in-istanbul/', alt: '/rehber/istanbulda-daire-nereden-alinir/', type: 'article', published: YAYIN, updated: GUN, amac: 'oturum',
  crumbs: [['Guides', 'https://nexeralive.com/en/guides/']], related: ['buying-property-in-turkey-as-a-foreigner', 'off-plan-vs-completed-property', 'title-deed-checklist', 'total-cost-of-buying-property-in-turkey'],
  kicker: 'GUIDE · WHERE TO BUY', title: 'Where to Buy an Apartment in Istanbul: Five Routes Compared', h1: 'Where to buy an apartment <span>in Istanbul.</span>',
  desc: 'Five ways to buy an apartment in Istanbul: from a developer, an estate agency, listing portals, the owner or an urban-renewal project. Strengths, risks and how to verify each seller.',
  lead: 'When you buy in Istanbul, the first decision is not the district but who you buy from. The same budget can buy a new flat from a developer, a finished flat through an agency or a resale from its owner, and each route needs different checks.',
  answer: 'There are five routes: from the developer building a new project, through a licensed estate agency, through listing portals, directly from the owner, or from the developer’s share of an urban-renewal project. Buying from a developer suits people who can wait and want to spread payments; a finished flat suits people who want to move in now. On any route, first verify the title record, the building or occupancy permit and the seller’s authority, and tie your payment to the title transfer.',
  body: `
<h2>The five routes side by side</h2>
<div class="tw"><table><tr><th>Buy from</th><th>Suits</th><th>Strength</th><th>Check</th></tr>
<tr><td>Developer (new project)</td><td>Buyers who can wait and want instalments</td><td>New building, choice of floor and facade, payment plan, no agency in between</td><td>Building permit, delivery date, specification, form of contract</td></tr>
<tr><td>Estate agency</td><td>Buyers comparing options in one district</td><td>Seeing several flats quickly</td><td>Agency licence, service fee, written agreement</td></tr>
<tr><td>Listing portals</td><td>Price research</td><td>Wide choice and price comparison</td><td>Who placed the listing, real photos, pressure to pay fast</td></tr>
<tr><td>Owner</td><td>Resale buyers</td><td>Direct negotiation</td><td>Mortgages and attachments, occupancy permit, unpaid dues</td></tr>
<tr><td>Urban-renewal project</td><td>Buyers who want a new building in an established district</td><td>The main way to find a new flat in built-up areas such as Kadıköy</td><td>Agreement with existing owners, stage of the process, building permit</td></tr>
</table></div>
<h2>How to verify the seller</h2>
<ul>
<li><b>Developer:</b> ask for the full company name and the contractor certificate number, which can be checked in the system of the Ministry of Environment, Urbanisation and Climate Change. Visit a building the company has finished.</li>
<li><b>Agency:</b> ask for its real-estate trade licence (taşınmaz ticareti yetki belgesi).</li>
<li><b>Listing:</b> the Ministry of Trade’s Electronic Listing Verification System (EİDS) verifies the identity and authority of the person who placed it. Do not send a deposit for an unverified listing.</li>
<li><b>Owner:</b> compare the name on the title deed with the ID. See our <a href="/en/guides/title-deed-checklist/">title deed checklist</a>.</li>
</ul>
<h2>Seven questions for a developer</h2>
<ol>
<li>Has the building permit been issued? What are its date and number?</li>
<li>Who owns the land, and which contract gives the developer the right to sell?</li>
<li>Will the contract be made before a notary and annotated on the title deed?</li>
<li>Are the delivery date and the consequences of delay in writing?</li>
<li>Does the price include VAT, parking and utility connections?</li>
<li>Are instalments fixed or do they increase, and how is the increase calculated?</li>
<li>If the flat is sold as “smart”, which devices are named in the specification?</li>
</ol>
<p>If a project does not have its building permit yet, speak to an independent lawyer before signing or paying anything. The rules on pre-paid housing sales are on the Ministry of Trade page linked below.</p>
<h2>Which district? Budget first, then transport</h2>
<p>On the Asian side, Kadıköy, Üsküdar and Ataşehir are closer to the centre, while Maltepe, Kartal, Pendik and Tuzla stretch along the coast and the rail line. Compare commuting time, the nearest rail stop and the age of the building together, and look at current prices of similar flats on the same street rather than district averages.</p>
<h2>Protecting your payment</h2>
<p>The <a href="/en/guides/secure-payment-system-for-property-sales/"><b>Secure Payment System</b></a> holds the sale price in a pooled account until the title is transferred and has been mandatory since 1 January 2027; the part paid with a bank loan stays outside it. For the full budget, use our <a href="/en/guides/total-cost-of-buying-property-in-turkey/">total cost guide</a>. If you are not a Turkish citizen, read <a href="/en/guides/buying-property-in-turkey-as-a-foreigner/">buying property in Türkiye as a foreigner</a>.</p>
<h2>Buying from NEXERA</h2>
<p>We wrote this guide as a building contractor, and the project below is our own. NEXERA İnşaat has worked in Istanbul since 2015. Our project on sale is <a href="/en/nexera-port/"><b>NEXERA PORT</b></a> in Esenyalı, Pendik:</p>
<ul>
<li>One-bedroom (1+1) apartments of 44–52 m² gross and two-bedroom (2+1) apartments of 63–84 m² gross, with one parking space each.</li>
<li>Price list of 22.11.2026: TRY 3.84–7.48 million including VAT.</li>
<li>50% down and the balance over 36, 24 or 12 months interest-free (no interest is added and the instalments add up to the balance; lira instalments step up every 6 months), or 20% off for cash.</li>
<li><b>The building permit has not been issued yet</b>, and no delivery date has been announced. Ask us the seven questions above too.</li>
</ul>
<p>See every unit floor by floor on the <a href="/port/#en">apartment selection page</a>.</p>`,
  sources: [
    ['Ministry of Trade — Electronic Listing Verification System, EİDS (Turkish)', S.eids],
    ['Ministry of Trade — Pre-paid housing sales (Turkish)', S.onod],
    ['Ministry of Trade — Secure Payment System for real-estate sales (Turkish)', S.guv],
    ['Ministry of Environment, Urbanisation and Climate Change — checking a contractor certificate number (Turkish)', S.yambis],
    ['General Directorate of Land Registry and Cadastre (TKGM)', S.tkgm]
  ]
};
