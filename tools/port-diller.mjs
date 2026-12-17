// NEXERA PORT tanıtım sayfaları — Arapça (/ar/nexera-port/) ve Rusça (/ru/nexera-port/).
// Kullanım: node tools/port-diller.mjs  (rehber.mjs'den sonra). Rakamlar icerik-port.mjs ile aynı kaynaktan: www/port 22.11.2026 fiyat listesi.
// Teslim tarihi ve vatandaşlık uygunluğu yazılmaz; getiri vaadi yok.
import fs from 'node:fs';
import { ORG, SITE } from './kimlik.mjs';
import { ldPort } from './icerik-port.mjs';

const OUT = new URL('../www/', import.meta.url).pathname;
const GUN = '2026-12-18';
const ALT = [['tr', SITE + '/nexera-port/'], ['en', SITE + '/en/nexera-port/'], ['ar', SITE + '/ar/nexera-port/'], ['ru', SITE + '/ru/nexera-port/']];
const LOGO = `<svg viewBox="-4 -4 211 155" aria-hidden="true"><path fill="#3d8bff" d="M0 5L42 5L128 72L100 90L40 47L40 135L0 150Z"/><path fill="#3d8bff" d="M96 0L203 73L96 147L96 110L148 73L96 38Z"/></svg>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const css = `:root{--ink:#040914;--gold:#d9b878;--gold2:#f6dca6;--text:#e8edf6;--muted:#8c9bb8;--line:rgba(217,184,120,.22);--line2:rgba(120,160,230,.18)}
*{box-sizing:border-box;margin:0;padding:0}html{background:var(--ink)}body{background:radial-gradient(120% 60% at 80% 0%,#0b1d3d 0,var(--ink) 60%) fixed;color:var(--text);font:400 17px/1.8 Manrope,system-ui,sans-serif}
html[lang=ar] body{font-family:Cairo,Manrope,system-ui,sans-serif}a{color:var(--gold2)}
header{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px clamp(16px,5vw,64px);flex-wrap:wrap}header a.logo{display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--text);font:600 14px Manrope;letter-spacing:.5em}header svg{width:38px}
header nav{display:flex;flex-wrap:wrap;gap:8px}header nav a{font:400 12px Manrope;color:var(--muted);text-decoration:none;border:1px solid var(--line);padding:5px 10px}header nav a[aria-current]{color:var(--gold2);border-color:var(--gold)}
main{max-width:860px;margin:0 auto;padding:30px clamp(16px,5vw,40px) 60px}.k{font:400 12px Manrope;letter-spacing:.2em;color:var(--gold)}
h1{font:500 clamp(30px,5vw,50px)/1.2 Manrope,serif;margin:16px 0 20px;color:#fff}h1 span{color:var(--gold2)}.lead{font-size:19px;color:#d5ddee;margin-bottom:22px}
.answer{border:1px solid var(--line);background:rgba(217,184,120,.06);padding:18px 20px;margin:0 0 30px}.answer b{display:block;font-size:12px;letter-spacing:.15em;color:var(--gold);margin-bottom:6px}
h2{font:600 clamp(22px,3vw,28px)/1.3 Manrope;color:#fff;margin:36px 0 12px}p{margin:0 0 16px;color:#c9d2e4}ul{margin:0 0 16px;padding-inline-start:22px;color:#c9d2e4}li{margin:6px 0}b{color:#fff;font-weight:600}
.tw{overflow-x:auto;margin:6px 0 22px}table{border-collapse:collapse;width:100%;font-size:15px;min-width:560px}th,td{border-bottom:1px solid var(--line2);padding:10px 12px;text-align:start;color:#c9d2e4}th{font-size:12px;color:var(--gold);font-weight:400}
.note{font-size:14px;color:var(--muted);border-inline-start:1px solid var(--line);padding-inline-start:14px;margin:26px 0}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}.btns a{font:600 13px Manrope;padding:12px 18px;border:1px solid var(--gold);color:var(--gold2);text-decoration:none}.btns a.ana{background:var(--gold);color:var(--ink)}
.num{direction:ltr;unicode-bidi:isolate;display:inline-block}
footer{border-top:1px solid var(--line2);padding:26px clamp(16px,5vw,64px);font:400 12px/1.9 Manrope;color:var(--muted);display:flex;flex-wrap:wrap;gap:8px 30px;justify-content:space-between}footer a{color:var(--muted)}`;

const N = s => `<span class="num">${s}</span>`;

const T = {
  ar: {
    dir: 'rtl', hash: 'ar', loc: 'ar',
    title: 'نكسيرا بورت NEXERA PORT: شقق للبيع في بنديك، إسطنبول',
    desc: 'NEXERA PORT مشروع سكني لشركة نكسيرا للإنشاءات (NEXERA İnşaat) في حي إسنيالي، بنديك، على الجانب الآسيوي من إسطنبول: بلوك A من 8 طوابق وبلوك B من 5 طوابق، شقق 1+1 و2+1 بمساحة إجمالية 44–84 م². أسعار قائمة 22.11.2026 من 3.84 إلى 7.48 مليون ليرة تركية شاملة الضريبة؛ دفعة أولى 50% والباقي على 36 أو 24 أو 12 شهرًا بدون فوائد.',
    kicker: 'NEXERA PORT · بنديك / إسنيالي · إسطنبول',
    h1: 'NEXERA PORT: <span>شقق للبيع في بنديك، إسطنبول.</span>',
    lead: 'NEXERA PORT مشروع سكني من بلوكين تطوّره شركة نكسيرا للإنشاءات (NEXERA İnşaat) في حي إسنيالي بمنطقة بنديك على الجانب الآسيوي من إسطنبول. الشقق معروضة للبيع: اختر الشقة على مخطط المبنى واطّلع على سعرها وخطة الدفع في صفحة <a href="/port/#ar">nexeralive.com/port</a> باللغة العربية.',
    shortH: 'الإجابة المختصرة',
    answer: `NEXERA PORT مشروع سكني معروض للبيع لشركة نكسيرا للإنشاءات في إسنيالي، بنديك، إسطنبول. تضم قائمة الأسعار بتاريخ ${N('22.11.2026')} عدد ${N('101')} شقة في بلوكين: شقق بغرفة نوم واحدة (1+1) بمساحة إجمالية ${N('44–52')} م²، وشقق بغرفتي نوم (2+1) بمساحة إجمالية ${N('63–84')} م²، وأسعار القائمة من ${N('3.84')} إلى ${N('7.48')} مليون ليرة تركية شاملة ضريبة القيمة المضافة. الدفع: دفعة أولى ${N('50%')} والباقي على ${N('36')} أو ${N('24')} أو ${N('12')} شهرًا بدون فوائد، أو خصم ${N('20%')} عند الدفع نقدًا.`,
    h2a: 'لمحة عن المشروع',
    list: [
      '<b>الموقع:</b> حي إسنيالي، بنديك، إسطنبول (الجانب الآسيوي).',
      '<b>البلوكات:</b> بلوك A من 8 طوابق، وبلوك B من 5 طوابق. موقف سيارات وملجأ في الطابق السفلي؛ موقف لسيارة واحدة لكل شقة.',
      '<b>أنواع الشقق:</b> 1+1 (غرفة نوم وصالة) و2+1 (غرفتا نوم وصالة). شقق مطلة على الحديقة أو الطريق أو جهة المطار، وشقق زاوية.',
      '<b>المطوّر والمنفّذ:</b> نكسيرا للإنشاءات (Nexera İnşaat Limited Şirketi)، إسطنبول، منذ 2015.'
    ],
    h2b: 'نطاقات الأسعار (قائمة 22.11.2026)',
    th: ['البلوك', 'النوع', 'المساحة الإجمالية', 'سعر القائمة (شامل الضريبة)'],
    rows: [['بلوك A (8 طوابق)', '1+1', '46–52 م²', '3.98 – 4.64 مليون ليرة'], ['بلوك A (8 طوابق)', '2+1', '63–84 م²', '5.46 – 7.48 مليون ليرة'], ['بلوك B (5 طوابق)', '1+1', '44 م²', '3.84 – 4.08 مليون ليرة'], ['بلوك B (5 طوابق)', '2+1', '73–76 م²', '6.37 – 6.84 مليون ليرة']],
    afterT: 'يرتفع سعر المتر المربع كلما ارتفع الطابق. تُعرض أسعار كل شقة وطابقها وواجهتها، والشقق المحجوزة أو المباعة، بشكل محدّث في <a href="/port/#ar">صفحة اختيار الشقة</a>. المبالغ بالدولار هناك محسوبة بسعر صرف اليوم وهي للعلم فقط.',
    h2c: 'خيارات الدفع',
    pay: ['<b>نقدًا:</b> خصم 20% من سعر القائمة.', '<b>بالتقسيط:</b> دفعة أولى 50%، والباقي على 36 أو 24 أو 12 شهرًا <b>بدون فوائد</b>. تزداد الأقساط بالليرة كل 6 أشهر.', '<b>العربون:</b> 5% من السعر، يُخصم من الدفعة الأولى.', 'رسوم الطابو والكاتب العدل وتكاليف الاشتراكات (الكهرباء والماء وغيرها) على المشتري.'],
    h2d: 'المشترون الأجانب والجنسية',
    cit: 'يمكن للمواطنين الأجانب الشراء في NEXERA PORT، وقوائم الأسعار وخطط الدفع متوفرة بالعربية. أما ما إذا كان شراء معيّن يمكن أن يدعم طلب الجنسية التركية عن طريق الاستثمار العقاري فيعتمد على شروط رسمية — مثل القيمة التقديرية للعقار وطريقة الدفع والشرح المسجّل في سند الملكية — ويُدرس لكل حالة على حدة. <b>اسألونا عن الأهلية.</b> نكسيرا شركة تطوير وبناء، وليست مكتب محاماة ولا مستشارًا للجنسية؛ للاطلاع على القواعد الرسمية راجعوا <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">المديرية العامة للطابو والمساحة</a> و<a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">المديرية العامة للنفوس والجنسية</a>، واستعينوا بمحامٍ مستقل لحالتكم.',
    h2e: 'المستندات',
    docs: '<a href="/port/pdf/NEXERA_PORT_Price_List_AR.pdf">قائمة الأسعار (PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_AR.pdf">خطط الدفع (PDF)</a>',
    note: 'الأسعار من قائمة 22.11.2026 وتشمل ضريبة القيمة المضافة. الصور والمخطط توضيحية وتُعتمد نهائيًا مع المشروع المعماري. تحتفظ نكسيرا بحق تغيير الأسعار والشروط. لا تذكر هذه الصفحة موعد التسليم؛ اسألونا عن الجدول الحالي. لا تتضمن هذه الصفحة أي وعد بعائد أو بارتفاع القيمة.',
    contact: 'للمعلومات والمواعيد',
    btn: 'اختر شقتك', home: 'الرئيسية',
    foot: 'نكسيرا للإنشاءات · Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B، كارتال / إسطنبول'
  },
  ru: {
    dir: 'ltr', hash: 'ru', loc: 'ru-RU',
    title: 'NEXERA PORT: квартиры на продажу в Пендике, Стамбул',
    desc: 'NEXERA PORT — жилой проект компании NEXERA İnşaat в районе Эсеньялы, Пендик (азиатская сторона Стамбула): блок A — 8 этажей, блок B — 5 этажей; квартиры 1+1 и 2+1 общей площадью 44–84 м². Цены по прайс-листу от 22.11.2026: 3,84–7,48 млн турецких лир с НДС; первый взнос 50%, остаток — 36, 24 или 12 месяцев без процентов.',
    kicker: 'NEXERA PORT · ПЕНДИК / ЭСЕНЬЯЛЫ · СТАМБУЛ',
    h1: 'NEXERA PORT: <span>квартиры на продажу в Пендике, Стамбул.</span>',
    lead: 'NEXERA PORT — жилой комплекс из двух блоков, который строит компания NEXERA İnşaat в районе Эсеньялы (Пендик) на азиатской стороне Стамбула. Квартиры в продаже: выберите квартиру на схеме здания и посмотрите цену и план оплаты на странице <a href="/port/#ru">nexeralive.com/port</a> на русском языке.',
    shortH: 'КОРОТКО',
    answer: 'NEXERA PORT — жилой проект NEXERA İnşaat в продаже в Эсеньялы, Пендик, Стамбул. В прайс-листе от 22.11.2026 — 101 квартира в двух блоках: однокомнатные (1+1) общей площадью 44–52 м² и двухкомнатные (2+1) общей площадью 63–84 м²; цены по прайс-листу 3,84–7,48 млн турецких лир с НДС. Оплата: первый взнос 50% и остаток на 36, 24 или 12 месяцев без процентов, либо скидка 20% при полной оплате.',
    h2a: 'О проекте',
    list: [
      '<b>Расположение:</b> район Эсеньялы, Пендик, Стамбул (азиатская сторона).',
      '<b>Блоки:</b> блок A — 8 этажей, блок B — 5 этажей. На подземном этаже — парковка и убежище; одно машино-место на каждую квартиру.',
      '<b>Типы квартир:</b> 1+1 (спальня и гостиная) и 2+1 (две спальни и гостиная). Квартиры с видом на сад, дорогу или в сторону аэропорта, угловые квартиры.',
      '<b>Девелопер и застройщик:</b> NEXERA İnşaat (Nexera İnşaat Limited Şirketi), Стамбул, с 2015 года.'
    ],
    h2b: 'Цены (прайс-лист от 22.11.2026)',
    th: ['Блок', 'Тип', 'Общая площадь', 'Цена по прайсу (с НДС)'],
    rows: [['Блок A (8 этажей)', '1+1', '46–52 м²', '3,98 – 4,64 млн лир'], ['Блок A (8 этажей)', '2+1', '63–84 м²', '5,46 – 7,48 млн лир'], ['Блок B (5 этажей)', '1+1', '44 м²', '3,84 – 4,08 млн лир'], ['Блок B (5 этажей)', '2+1', '73–76 м²', '6,37 – 6,84 млн лир']],
    afterT: 'Цена за м² растёт с этажом. Цена, этаж и сторона каждой квартиры, а также забронированные и проданные квартиры показаны в актуальном виде на <a href="/port/#ru">странице выбора квартиры</a>. Суммы в долларах там рассчитаны по курсу дня и носят справочный характер.',
    h2c: 'Варианты оплаты',
    pay: ['<b>Полная оплата:</b> скидка 20% от цены по прайс-листу.', '<b>Рассрочка:</b> первый взнос 50%, остаток на 36, 24 или 12 месяцев <b>без процентов</b>. Платежи в лирах увеличиваются каждые 6 месяцев.', '<b>Задаток:</b> 5% от цены, засчитывается в первый взнос.', 'Пошлину за тапу (свидетельство о праве собственности), нотариальные расходы и подключение коммунальных услуг оплачивает покупатель.'],
    h2d: 'Иностранные покупатели и гражданство',
    cit: 'Иностранные граждане могут покупать квартиры в NEXERA PORT; прайс-листы и планы оплаты есть на русском языке. Может ли конкретная покупка стать основанием для заявления на турецкое гражданство за инвестиции в недвижимость, зависит от официальных условий — оценочной стоимости, способа оплаты и отметки в тапу — и проверяется в каждом случае отдельно. <b>Спросите нас о соответствии.</b> NEXERA — девелопер и застройщик, а не юридическая фирма и не консультант по гражданству; официальные правила смотрите на сайтах <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">Главного управления земельного кадастра (TKGM)</a> и <a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">Главного управления по делам населения и гражданства (NVİ)</a>, а по своему случаю обратитесь к независимому юристу.',
    h2e: 'Документы',
    docs: '<a href="/port/pdf/NEXERA_PORT_Price_List_RU.pdf">Прайс-лист (PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_RU.pdf">Планы оплаты (PDF)</a>',
    note: 'Цены из прайс-листа от 22.11.2026, включая НДС. Изображения и схема носят иллюстративный характер и уточняются архитектурным проектом. NEXERA оставляет за собой право изменять цены и условия. Срок сдачи на этой странице не указан — уточняйте у нас. Страница не содержит обещаний доходности или роста стоимости.',
    contact: 'Информация и просмотры',
    btn: 'Выбрать квартиру', home: 'Главная',
    foot: 'NEXERA İnşaat · Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B, Картал / Стамбул'
  }
};

function page(lang){
  const t = T[lang], url = SITE + `/${lang}/nexera-port/`;
  const ld = [{ '@type': ORG['@type'], '@id': ORG['@id'] }, ...ldPort('en'),
    { '@type': 'WebPage', '@id': url + '#sayfa', url, name: t.title, description: t.desc, inLanguage: lang, dateModified: GUN, about: { '@id': SITE + '/port/#nexera-port' }, publisher: { '@id': ORG['@id'] }, isPartOf: { '@id': SITE + '/#site' } }];
  const nav = ALT.map(([l, u]) => `<a href="${u.replace(SITE, '')}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${{ tr: 'TR', en: 'EN', ar: 'AR', ru: 'RU' }[l]}</a>`).join('');
  return `<!doctype html><html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.desc)}"><link rel="canonical" href="${url}">
${ALT.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('')}<link rel="alternate" hreflang="x-default" href="${SITE}/en/nexera-port/">
<meta name="theme-color" content="#050b18"><meta property="og:type" content="website"><meta property="og:site_name" content="NEXERA"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Cairo:wght@400;600&display=swap" rel="stylesheet">
<style>${css}</style><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script><script src="/nx.js" defer></script></head>
<body data-proje="port"><header><a class="logo" href="/en/" aria-label="NEXERA">${LOGO}NEXERA</a><nav aria-label="Language">${nav}</nav></header>
<main><div class="k">${t.kicker}</div><h1>${t.h1}</h1><p class="lead">${t.lead}</p>
<div class="answer"><b>${t.shortH}</b><p>${t.answer}</p></div>
<div class="btns"><a class="ana" href="/port/#${t.hash}">${t.btn} →</a><a href="https://wa.me/905512720606">WhatsApp</a></div>
<h2>${t.h2a}</h2><ul>${t.list.map(x => `<li>${x}</li>`).join('')}</ul>
<h2>${t.h2b}</h2><div class="tw"><table><tr>${t.th.map(x => `<th>${x}</th>`).join('')}</tr>${t.rows.map(r => `<tr>${r.map((c, i) => `<td>${i ? N(c) : c}</td>`).join('')}</tr>`).join('')}</table></div><p>${t.afterT}</p>
<h2>${t.h2c}</h2><ul>${t.pay.map(x => `<li>${x}</li>`).join('')}</ul>
<h2>${t.h2d}</h2><p>${t.cit}</p>
<h2>${t.h2e}</h2><p>${t.docs}</p>
<p class="note">${t.note}</p>
<p>${t.contact}: <a href="tel:+905512720606">${N('+90 551 272 06 06')}</a> · <a href="tel:+905322725921">${N('+90 532 272 59 21')}</a> (WhatsApp) · <a href="mailto:info@nexeralive.com">info@nexeralive.com</a></p>
</main><footer><span>© ${new Date().getFullYear()} NEXERA İNŞAAT LTD. ŞTİ.</span><span>${t.foot}</span><span><a href="/en/privacy/">Privacy</a></span></footer></body></html>`;
}

for (const lang of ['ar', 'ru']){
  const dir = OUT + lang + '/nexera-port/'; fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + 'index.html', page(lang)); console.log('/' + lang + '/nexera-port/');
}
