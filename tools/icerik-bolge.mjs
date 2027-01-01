// Bölge rehberi (Pendik / Esenyalı): YAYINDA (sahibi 21.12.2026 20:13 onayladı; eski taslak adresi yeni adrese yönlendirilir).
// Aylık Pazar Notu: TASLAK (noindex, menü ve sitemap dışı).
// Pazar Notu rakamları elle yazılmaz: NEXERA Yönetim'deki "Piyasa özeti" ekranından (GET /piyasa/ozet) alınan JSON
// tools/pazar-verisi.json dosyasına konur; dosya yoksa sayfa "veri toplanıyor" der. Yayın için ayrıca onay gerekir.
import fs from 'node:fs';

const GUN = '2026-12-19';
const GUN_BOLGE = '2027-01-01', YAYIN_BOLGE = '2026-12-21';
const C_TR = [['Rehberler', 'https://nexeralive.com/rehber/']];
const S = {
  pendik: 'https://en.wikipedia.org/wiki/Pendik',
  pendikIst: 'https://en.wikipedia.org/wiki/Pendik_railway_station',
  sawMetro: 'https://en.wikipedia.org/wiki/Sabiha_G%C3%B6k%C3%A7en_Havaliman%C4%B1_(Istanbul_Metro)',
  onod: 'https://ticaret.gov.tr/duyurular/on-odemeli-konut-satislari-hakkinda-yonetmelik-onemli-duzenlemeler-getiriyor',
  guv: 'https://ticaret.gov.tr/haberler/tasinmaz-satislarinda-guvenli-odeme-sistemi-1-ocak-2027-itibariyla-zorunlu-uygulamaya-aliniyor',
};

export const BOLGE_PENDIK_TR = {
  slug: 'pendik-esenyali-yeni-konut', path: '/rehber/pendik-esenyali-yeni-konut/', eskiYol: '/taslak/pendik-esenyali-bolge-rehberi/', type: 'article', published: YAYIN_BOLGE, updated: GUN_BOLGE, amac: 'oturum', crumbs: C_TR,
  related: ['nexera-port', 'istanbulda-daire-nereden-alinir', 'projeden-mi-hazir-mi', 'konut-alim-maliyetleri'],
  kicker: 'BÖLGE REHBERİ · PENDİK', title: 'Pendik ve Esenyalı’da Yeni Daire: Ulaşım, Fiyat ve Taksit Örneği', h1: 'Pendik ve Esenyalı <span>bölge rehberi</span>',
  desc: 'Pendik Esenyalı’da projeden 1+1 ve 2+1 daire alacaklar için ulaşım, örnek fiyat ve taksit tablosu, sözleşme ve ruhsat kontrolü. Rakamlar NEXERA PORT’un 22.11.2026 listesinden.',
  lead: 'Pendik, İstanbul’un Anadolu yakasında sahil boyunca uzanan, raylı sistem ve havalimanı bağlantısı güçlü bir ilçedir. Esenyalı, Pendik’in doğusunda, Tuzla sınırına yakın bir mahalledir.',
  answer: 'Pendik’te Marmaray ve hızlı trenin durduğu Pendik istasyonu ile Kadıköy’den Sabiha Gökçen Havalimanı’na uzanan metro hattı bulunur. Örnek fiyat: Esenyalı’daki kendi projemiz NEXERA PORT’ta 1+1 daireler 3,84–4,64 milyon TL, 2+1 daireler 5,46–7,48 milyon TL’dir (22.11.2026 listesi, KDV dahil); %50 peşinat, kalan 36 aya kadar faizsiz. Projenin yapı ruhsatı henüz alınmamıştır. Karar vermeden önce ulaşım süresini, ruhsat durumunu ve sözleşmenin şeklini kontrol edin.',
  body: `
<h2>Ulaşım</h2>
<ul>
<li><b>Tren:</b> Pendik istasyonunda Marmaray banliyö trenleri ve yüksek hızlı trenler durur.</li>
<li><b>Metro ve havalimanı:</b> Kadıköy’den gelen metro hattı Sabiha Gökçen Havalimanı’na kadar uzanır.</li>
<li><b>Yol:</b> E-5 (D-100) ve TEM otoyolu ilçeden geçer.</li>
<li><b>Sahil:</b> Pendik Marmara Denizi kıyısındadır; kıyı boyunca uzanan sahil yolu Kartal ve Tuzla yönüne özel araçla ayrı bir güzergâh sunar.</li>
</ul>
<p>Evden işe gidiş süresini, bir sabah gerçekten yolculuk yaparak ölçmenizi öneririz.</p>
<h2>Konut seçenekleri</h2>
<p>Bölgede hem eski yapılar hem de yeni projeler bulunur. Yeni projede kat ve cephe seçme şansı ile taksitli ödeme imkânı vardır; eski yapıda ise hemen taşınabilirsiniz ama binanın yaşı ve deprem dayanımı önemlidir.</p>
<h2>Örnek: Esenyalı’da projeden daire kaça gelir, taksiti ne olur?</h2>
<p>Aşağıdaki rakamlar bölge ortalaması değildir. Kendi projemiz <a href="/nexera-port/">NEXERA PORT</a>’un 22.11.2026 tarihli fiyat listesinden ve ödeme planından üç örnektir; KDV dahildir.</p>
<div class="tw"><table><tr><th>Örnek daire</th><th>Brüt alan</th><th>Liste fiyatı</th><th>%50 peşinat</th><th>36 ay: ilk ve son taksit</th></tr>
<tr><td>1+1, B Blok zemin kat</td><td>44 m²</td><td>3.841.200 TL</td><td>1.920.600 TL</td><td>26.500 TL → 80.600 TL</td></tr>
<tr><td>1+1, A Blok 2. kat</td><td>46 m²</td><td>4.048.000 TL</td><td>2.024.000 TL</td><td>28.000 TL → 83.500 TL</td></tr>
<tr><td>2+1, A Blok 1. kat</td><td>63 m²</td><td>5.455.800 TL</td><td>2.727.900 TL</td><td>38.000 TL → 114.400 TL</td></tr>
</table></div>
<ul>
<li><b>Taksitler:</b> Eşit değildir, 6 ayda bir artar. Faiz eklenmez; taksitlerin toplamı kalan tutara eşittir. 24 ve 12 ay seçenekleri de vardır.</li>
<li><b>Peşin ödeme:</b> Liste fiyatından %20 indirim. İlk örnekte 3.072.960 TL.</li>
<li><b>Ayrıca ödenenler:</b> Tapu harcı, noter ve abonelikler alıcıya aittir. <a href="/rehber/konut-alim-maliyetleri/">Toplam maliyeti hesaplayın</a>.</li>
<li><b>Ruhsat:</b> Yapı ruhsatı henüz alınmamıştır ve teslim tarihi açıklanmamıştır.</li>
</ul>
<p>Hangi dairenin hâlâ satışta olduğu <a href="/port/">daire seçim sayfasında</a> görünür. Başka bir projeyle karşılaştırırken fiyatı brüt metrekareye bölün, peşinatı, toplam taksiti ve ruhsat durumunu yan yana yazın.</p>
<h2>Satın almadan önce</h2>
<ol>
<li>Yapı ruhsatı alındı mı, alınmadıysa sözleşme nasıl yapılacak?</li>
<li>Sözleşme müteahhitle kendi aranızda mı, noterde satış vaadi olarak mı yapılacak?</li>
<li>Ödeme planı Türk lirası mı, taksitler sabit mi artan mı?</li>
<li>Teslim tarihi ve gecikmede ne olacağı yazılı mı?</li>
</ol>
<p>Bölgede yeni proje yapan birden fazla müteahhit var; hangisini seçerseniz seçin aynı kontrol listesini uygulayın.</p>
<p>Ruhsatı çıkmamış bir projede imza ve ödemeden önce bağımsız bir avukata danışın. Tapu devrinde kredi dışındaki ödeme 1 Ocak 2027’den beri zorunlu olan <a href="/rehber/guvenli-odeme-sistemi/">Güvenli Ödeme Sistemi</a>’nden geçer.</p>
<h2>NEXERA PORT</h2>
<p>Bu rehberi bir müteahhit olarak biz hazırladık. Esenyalı’daki projemiz <a href="/nexera-port/"><b>NEXERA PORT</b></a>’un daireleri satıştadır; <b>yapı ruhsatı henüz alınmamıştır</b>. Daireleri <a href="/port/">daire seçim sayfasında</a> kat kat görebilirsiniz.</p>`,
  sources: [
    ['Pendik (Vikipedi, İngilizce)', S.pendik],
    ['Pendik tren istasyonu (Vikipedi, İngilizce)', S.pendikIst],
    ['Sabiha Gökçen Havalimanı metro istasyonu (Vikipedi, İngilizce)', S.sawMetro],
    ['Ticaret Bakanlığı — Ön ödemeli konut satışları', S.onod],
    ['Ticaret Bakanlığı — Güvenli Ödeme Sistemi 1 Ocak 2027 itibarıyla zorunlu', S.guv],
  ],
};

// ---------- Pazar Notu
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tl = (n) => Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 0 });
function pazarVerisi() {
  try { return JSON.parse(fs.readFileSync(new URL('./pazar-verisi.json', import.meta.url), 'utf8')); } catch { return null; }
}
function pazarGovdesi(v) {
  const rows = (v?.satirlar ?? v?.ilceler ?? []).filter((x) => x.medyan_m2);   // Yönetim "Piyasa özeti" çıktısı aynen konabilir
  if (!rows.length) {
    return `<p><b>Bu ayın verisi toplanıyor.</b> Pazar Notu, NEXERA’nın takip ettiği ilanlardan hesaplanan ortanca m² fiyatlarıyla her ay güncellenir.</p>`;
  }
  const satir = rows.map((x) => `<tr><td>${x.ilce}</td><td>${x.oda && x.oda !== '—' ? x.oda : 'Tümü'}</td><td>${tl(x.medyan_m2)} TL</td><td>${x.degisim_yuzde == null ? '—' : `%${String(x.degisim_yuzde).replace('.', ',')}`}</td><td>${x.ilan ?? x.ilan_sayisi ?? '—'}</td></tr>`).join('');
  return `<p>Aşağıdaki rakamlar ${v.donem ?? ''} döneminde takip ettiğimiz satılık konut ilanlarından hesaplanan ortanca (medyan) m² fiyatlarıdır. İlan fiyatıdır; gerçekleşen satış fiyatı farklı olabilir.</p>
<div class="tw"><table><tr><th>İlçe</th><th>Oda</th><th>Ortanca m² fiyatı</th><th>Önceki 90 güne göre</th><th>İlan sayısı</th></tr>${satir}</table></div>
${v.not ? `<p>${v.not}</p>` : ''}`;
}
export function PAZAR_NOTU_TR() {
  const v = pazarVerisi();
  const d = new Date(GUN + 'T12:00:00Z');
  const ay = `${AYLAR[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return {
    slug: 'pazar-notu', path: '/taslak/pazar-notu/', draft: true, type: 'article', updated: v?.guncelleme ?? GUN, amac: 'yatirim', crumbs: C_TR,
    kicker: `PAZAR NOTU · ${ay.toLocaleUpperCase('tr-TR')}`, title: `Pazar Notu: Anadolu Yakasında Konut Fiyatları (${ay})`, h1: `Pazar Notu <span>${ay}</span>`,
    desc: 'NEXERA’nın her ay yayımladığı kısa konut piyasası notu: Anadolu yakasında ilçe ve oda tipine göre ortanca m² ilan fiyatları.',
    lead: 'Her ay, takip ettiğimiz ilanlardan Anadolu yakasındaki konut fiyatlarının kısa bir özetini paylaşıyoruz.',
    body: pazarGovdesi(v),
  };
}
