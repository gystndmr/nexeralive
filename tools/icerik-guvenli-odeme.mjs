// Taşınmaz Güvenli Ödeme Sistemi rehberi (TR + EN). 1.1.2027'de resmî metinlerden yazıldı: Resmî Gazete 29.04.2026/33238 (ek madde 1),
// Ticaret Bakanlığı 31.12.2026 duyurusu ve 30.11.2026 rehberi, TKGM hizmet sayfası. Kural değişirse önce bu kaynaklara bakın.
const GUN = '2027-01-01';
const S = {
  zorunlu: 'https://ticaret.gov.tr/haberler/tasinmaz-satislarinda-guvenli-odeme-sistemi-1-ocak-2027-itibariyla-zorunlu-uygulamaya-aliniyor',
  rehber: 'https://ticaret.gov.tr/duyurular/tasinmaz-satislarinda-guvenli-odeme-sistemi-rehberi',
  tkgm: 'https://www.tkgm.gov.tr/e-hizmetler/diger-hizmetler/guvenli-odeme-sistemi',
  rg: 'https://www.resmigazete.gov.tr/eskiler/2026/04/20260429-4.htm',
  onod: 'https://ticaret.gov.tr/duyurular/on-odemeli-konut-satislari-hakkinda-yonetmelik-onemli-duzenlemeler-getiriyor'
};
export const ODEME_TR = {
  slug: 'guvenli-odeme-sistemi', path: '/rehber/guvenli-odeme-sistemi/', alt: '/en/guides/secure-payment-system-for-property-sales/', type: 'article', published: GUN, updated: GUN, amac: 'oturum',
  crumbs: [['Rehberler', 'https://nexeralive.com/rehber/']], related: ['tapu-kontrol-listesi', 'konut-alim-maliyetleri', 'projeden-mi-hazir-mi', 'pendik-esenyali-yeni-konut'],
  kicker: 'REHBER · TAPUDA ÖDEME', title: 'Tapuda Güvenli Ödeme Sistemi 2027: Zorunlu mu, Nasıl İşler?', h1: 'Tapuda Güvenli Ödeme Sistemi: <span>zorunlu mu, nasıl işler?</span>',
  desc: 'Taşınmaz satışında Güvenli Ödeme Sistemi 1 Ocak 2027’den beri zorunlu. Hangi ödemeler kapsamda, banka kredisi ne oluyor, adımlar, bankalar, 600 TL kullanım bedeli ve iade: resmî kaynaklarla.',
  lead: 'Ev, arsa ya da iş yeri alırken paranın ne zaman satıcıya geçeceği artık sisteme bağlı: bedel havuz hesabında bekler, tapu devri bitince satıcıya aktarılır.',
  answer: 'Evet, zorunlu. Ticaret Bakanlığı’nın 31 Aralık 2026 duyurusuna göre Güvenli Ödeme Sistemi, 1 Ocak 2027’den itibaren taşınmaz satışlarında zorunludur; 1 Aralık 2026’daki ilk aşamada isteğe bağlıydı. Satış bedelinin nakit, havale veya EFT ile ödenen kısmı bu sistemden geçer; banka veya finansman şirketi kredisiyle ödenen kısım sistemin dışındadır.',
  body: `
<h2>Kimler ve hangi ödemeler kapsamda?</h2>
<p>Kural, Taşınmaz Ticareti Hakkında Yönetmelik’in ek 1. maddesindedir.</p>
<div class="tw"><table><tr><th>Soru</th><th>Yönetmeliğe göre</th></tr>
<tr><td>Kimin satışı?</td><td>İşletmelerin ve diğer gerçek veya tüzel kişilerin taşınmaz satışı. Yani yalnız emlakçı aracılığıyla yapılanlar değil, sahibinden satış da kapsamda.</td></tr>
<tr><td>Hangi ödeme?</td><td>Bedelin nakit, havale veya EFT ile ödenen kısmı ya da tamamı.</td></tr>
<tr><td>Banka kredisi?</td><td>Banka, finansman veya tasarruf finansman şirketinin kredilendirdiği tutar dışarıda kalır; kredi dışındaki ödeme sistemden geçer.</td></tr>
<tr><td>Kullanım bedelini kim öder?</td><td>Bedel, satıcıya aktarılan tutardan düşülür. Bakanlığın rehberinde işlem başına 600 TL yazar; birden çok satıcı varsa aralarında eşit bölünür.</td></tr>
</table></div>
<p>Bakanlık bazı satışları kapsam dışında bırakabiliyor. 1 Ocak 2027’de baktığımız resmî sayfalarda böyle bir liste görmedik; özel bir durumunuz varsa tapu müdürlüğüne sorun.</p>
<h2>Adım adım nasıl işler?</h2>
<ol>
<li><b>Satıcı başvurur:</b> Web Tapu’da satış başvurusunu açar, havuz hesabının bankasını seçer, sistemden ödenecek tutarı ve kendi IBAN’ını yazar.</li>
<li><b>Referans numarası gelir:</b> Tapu ve Kadastro, numarayı alıcıya ve satıcıya SMS ile gönderir.</li>
<li><b>Alıcı öder:</b> Kendi bankasının mobil veya internet uygulamasındaki “Taşınmaz Güvenli Ödeme” bölümüne bu numarayı girer, ada ve parseli kontrol eder, parayı gönderir. Para alıcının kendi hesabından çıkmalıdır; tek seferde ya da parça parça gönderilebilir.</li>
<li><b>Para bekler:</b> Tutar havuz hesabında bloke edilir. Tapu müdürlüğü, paranın bloke edildiğini görmeden satışı tamamlamaz.</li>
<li><b>Tapu devredilir:</b> İmzadan hemen sonra para satıcıya geçer. Satış iptal olursa alıcıya iade edilir.</li>
</ol>
<h2>Hangi bankalarla yapılabiliyor?</h2>
<p>Bakanlığın 31 Aralık 2026 listesi:</p>
<ul>
<li><b>Havuz hesabını tutan bankalar:</b> Ziraat Bankası, VakıfBank, Halkbank ve Vakıf Katılım. Alıcının ya da satıcının bu bankada hesabı olması gerekmez.</li>
<li><b>Alıcının ödeyebildiği bankalar:</b> Ziraat Bankası, VakıfBank, Halkbank, Vakıf Katılım, Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, Türk Ekonomi Bankası, Garanti BBVA, AnadoluBank, Fibabanka, Akbank, Enpara Bank, Kuveyt Türk ve DenizBank. Alıcının bunlardan birinde hesabı olmalıdır.</li>
</ul>
<h2>Projeden (topraktan) daire alırken ne değişir?</h2>
<p>Sistem, Web Tapu’daki satış başvurusuyla, yani tapu devriyle birlikte çalışır. Tapu devrinden önce sözleşmeyle ödenen kapora, peşinat ve taksitler için baktığımız resmî metinlerde ayrı bir açıklama görmedik. Bu yüzden projeden alımda güvence yine sözleşmenin kendisidir:</p>
<ul>
<li>Yapı ruhsatının alınıp alınmadığını ve numarasını sorun.</li>
<li>Satış vaadi sözleşmesini noterde yaptırmayı ve tapuya şerh ettirmeyi avukatınızla konuşun.</li>
<li>Ödemeleri yalnız şirketin kendi unvanına ait banka hesabına yapın, açıklamaya daire ve sözleşme bilgisini yazın.</li>
<li>Tapu devrinde kalan ödemenin bu sistemden geçeceğini hesaba katın.</li>
</ul>
<p>Ayrıntılar: <a href="/rehber/projeden-mi-hazir-mi/">projeden mi, hazır konut mu?</a></p>
<h2>Sık sorulanlar</h2>
<h3>Parayı elden ya da normal EFT ile gönderebilir miyim?</h3>
<p>Kredi dışındaki nakit, havale ve EFT ödemeleri için sistem zorunludur. Tapu müdürlüğü, sistemden ödenecek tutar bloke edilmeden satışı tamamlamaz.</p>
<h3>Yabancı alıcı da bu sistemi kullanacak mı?</h3>
<p>Yönetmelik alıcının uyruğuna göre ayrım yazmıyor. Yabancı alıcılardan istenen döviz alım belgesiyle (DAB) birlikte nasıl uygulanacağını baktığımız duyurularda görmedik; tapu müdürlüğüne veya bankanıza sorun. Genel adımlar: <a href="/rehber/yabancilar-konut-satin-alma/">yabancılar Türkiye’de konut nasıl satın alır?</a></p>
<h3>Biri arayıp “güvenli ödeme için para gönderin” derse?</h3>
<p>Göndermeyin. Bakanlık, sistemde telefonla arama ya da SMS onayı gibi bir adım olmadığını yazıyor. İşlem yalnız Web Tapu’dan ve bankanızın kendi uygulamasından yürür.</p>`,
  sources: [
    ['Ticaret Bakanlığı: Güvenli Ödeme Sistemi 1 Ocak 2027 itibarıyla zorunlu (31 Aralık 2026)', S.zorunlu],
    ['Ticaret Bakanlığı: Taşınmaz Satışlarında Güvenli Ödeme Sistemi Rehberi (30 Kasım 2026)', S.rehber],
    ['Tapu ve Kadastro Genel Müdürlüğü: Güvenli Ödeme Sistemi', S.tkgm],
    ['Resmî Gazete, 29 Nisan 2026, sayı 33238: Yönetmelik değişikliği, ek madde 1', S.rg],
    ['Ticaret Bakanlığı: Ön ödemeli konut satışları', S.onod]
  ]
};
export const ODEME_EN = {
  slug: 'secure-payment-system-for-property-sales', path: '/en/guides/secure-payment-system-for-property-sales/', alt: '/rehber/guvenli-odeme-sistemi/', type: 'article', published: GUN, updated: GUN, amac: 'oturum',
  crumbs: [['Guides', 'https://nexeralive.com/en/guides/']], related: ['title-deed-checklist', 'total-cost-of-buying-property-in-turkey', 'buying-property-in-turkey-as-a-foreigner', 'off-plan-vs-completed-property'],
  kicker: 'GUIDE · PAYING AT THE TITLE DEED OFFICE', title: 'Turkey’s Secure Payment System for Property Sales: Mandatory from 2027', h1: 'Turkey’s Secure Payment System <span>for property sales.</span>',
  desc: 'Since 1 January 2027 the price of a property in Türkiye goes through a state-backed escrow system. What it covers, bank loans, the steps, participating banks, the TRY 600 fee and refunds, with official sources.',
  lead: 'Escrow in Turkey is no longer something you have to negotiate: the price waits in a pool account and reaches the seller only when the title deed has changed hands.',
  answer: 'Yes, it is mandatory. According to the Ministry of Trade announcement of 31 December 2026, the Secure Payment System (Güvenli Ödeme Sistemi) has been compulsory for real-estate sales in Türkiye since 1 January 2027; it was optional in its first phase from 1 December 2026. The part of the price paid in cash, by bank transfer or EFT goes through the system; the part financed by a bank or finance company loan stays outside it.',
  body: `
<h2>Who and what does it cover?</h2>
<p>The rule is Additional Article 1 of the Regulation on Real Estate Trade (Taşınmaz Ticareti Hakkında Yönetmelik).</p>
<div class="tw"><table><tr><th>Question</th><th>What the regulation says</th></tr>
<tr><td>Whose sale?</td><td>Sales by businesses and by any other natural or legal person, so a sale directly from the owner is covered too.</td></tr>
<tr><td>Which payment?</td><td>All or part of the price paid in cash, by bank transfer or by electronic funds transfer (EFT).</td></tr>
<tr><td>Bank loans?</td><td>The amount lent by a bank, finance company or savings-finance company is excluded; everything else goes through the system.</td></tr>
<tr><td>Who pays the fee?</td><td>It is deducted from the money passed to the seller. The Ministry’s guide gives TRY 600 per transaction, split equally if there are several sellers.</td></tr>
</table></div>
<p>Some sales can be left outside the system. We found no published list on the official pages we checked on 1 January 2027, so ask the land registry office if your case is unusual.</p>
<h2>How it works, step by step</h2>
<ol>
<li><b>The seller applies</b> in Web Tapu, the online land registry, chooses the pool-account bank, and enters the amount to be paid through the system and the seller’s IBAN.</li>
<li><b>A reference number</b> is sent to buyer and seller by text message from the land registry directorate (TKGM).</li>
<li><b>The buyer pays</b> in the “Taşınmaz Güvenli Ödeme” section of their own bank’s mobile or internet banking, after checking the plot details shown. The money must come from the buyer’s own account and can be sent in one or several payments.</li>
<li><b>The money is blocked</b> in the pool account. The land registry office does not complete the sale until it sees this.</li>
<li><b>The title is transferred</b> and the money goes to the seller straight afterwards. If the sale is cancelled, it is returned to the buyer.</li>
</ol>
<h2>Which banks take part?</h2>
<p>From the Ministry’s list of 31 December 2026:</p>
<ul>
<li><b>Pool-account banks:</b> Ziraat Bankası, VakıfBank, Halkbank and Vakıf Katılım. Neither side needs an account there.</li>
<li><b>Banks a buyer can pay from:</b> Ziraat Bankası, VakıfBank, Halkbank, Vakıf Katılım, Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, Türk Ekonomi Bankası (TEB), Garanti BBVA, AnadoluBank, Fibabanka, Akbank, Enpara Bank, Kuveyt Türk and DenizBank. The buyer needs an account with one of them.</li>
</ul>
<h2>Foreign buyers</h2>
<p>The regulation makes no distinction by nationality. Foreign buyers also need a foreign-exchange certificate (DAB); the announcements we read do not explain how the two work together, so ask the land registry office or your bank before you convert money. In practice, plan to open an account at one of the participating banks early. See <a href="/en/guides/buying-property-in-turkey-as-a-foreigner/">buying property in Türkiye as a foreigner</a>.</p>
<h2>Buying off-plan</h2>
<p>The system runs together with the sale application in Web Tapu, that is, with the title transfer. We found no separate explanation in the official texts for deposits and instalments paid under a contract before that day. For those payments your protection is still the contract:</p>
<ul>
<li>Ask whether the building permit has been issued, and its number.</li>
<li>Discuss a notarised sales-promise contract annotated on the title deed with your lawyer.</li>
<li>Pay only into a bank account in the company’s own legal name, and write the unit and contract in the payment description.</li>
<li>Expect the balance paid at the title transfer to go through the system.</li>
</ul>
<p>More: <a href="/en/guides/off-plan-vs-completed-property/">off-plan vs completed property</a>.</p>
<h2>Beware of phone calls</h2>
<p>The Ministry says no phone call or text-message approval is part of the process. If someone calls and asks you to send money “for the secure payment system”, do not pay. It runs only in Web Tapu and in your own bank’s app.</p>`,
  sources: [
    ['Ministry of Trade: Secure Payment System mandatory as of 1 January 2027 (31 December 2026, Turkish)', S.zorunlu],
    ['Ministry of Trade: guide to the Secure Payment System (30 November 2026, Turkish)', S.rehber],
    ['General Directorate of Land Registry and Cadastre (TKGM): Secure Payment System (Turkish)', S.tkgm],
    ['Official Gazette, 29 April 2026, no. 33238: amendment adding Additional Article 1 (Turkish)', S.rg],
    ['Ministry of Trade: pre-paid housing sales (Turkish)', S.onod]
  ]
};
