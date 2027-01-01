// NEXERA PORT tanıtım sayfaları — Arapça, Rusça, Farsça, Almanca, Fransızca ve Çince (/ar|ru|fa|de|fr|zh/nexera-port/).
// Kullanım: node tools/port-diller.mjs  (rehber.mjs'den sonra). Rakamlar icerik-port.mjs ile aynı kaynaktan: www/port 22.11.2026 fiyat listesi.
// Teslim tarihi ve vatandaşlık uygunluğu yazılmaz; getiri vaadi yok.
import fs from 'node:fs';
import { ORG, SITE } from './kimlik.mjs';
import { ldPort } from './icerik-port.mjs';

const OUT = new URL('../www/', import.meta.url).pathname;
const GUN = '2026-12-18';
const ALT = [['tr', SITE + '/nexera-port/'], ['en', SITE + '/en/nexera-port/'], ['ar', SITE + '/ar/nexera-port/'], ['ru', SITE + '/ru/nexera-port/'], ['fa', SITE + '/fa/nexera-port/'], ['de', SITE + '/de/nexera-port/'], ['fr', SITE + '/fr/nexera-port/'], ['zh', SITE + '/zh/nexera-port/']];
export const LOGO = `<svg viewBox="-4 -4 211 155" aria-hidden="true"><path fill="#3d8bff" d="M0 5L42 5L128 72L100 90L40 47L40 135L0 150Z"/><path fill="#3d8bff" d="M96 0L203 73L96 147L96 110L148 73L96 38Z"/></svg>`;
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export const css = `:root{--ink:#040914;--gold:#d9b878;--gold2:#f6dca6;--text:#e8edf6;--muted:#8c9bb8;--line:rgba(217,184,120,.22);--line2:rgba(120,160,230,.18)}
*{box-sizing:border-box;margin:0;padding:0}html{background:var(--ink)}body{background:radial-gradient(120% 60% at 80% 0%,#0b1d3d 0,var(--ink) 60%) fixed;color:var(--text);font:400 17px/1.8 Manrope,system-ui,sans-serif}
html[lang=ar] body{font-family:Cairo,Manrope,system-ui,sans-serif}html[lang=fa] body{font-family:Vazirmatn,Manrope,system-ui,sans-serif}html[lang=ar] :is(h1,h2,.k,nav a,.btns a){font-family:Cairo,Manrope,sans-serif;letter-spacing:0}html[lang=fa] :is(h1,h2,.k,nav a,.btns a){font-family:Vazirmatn,Manrope,sans-serif;letter-spacing:0}html[lang=zh] body,html[lang=zh] :is(h1,h2){font-family:Manrope,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif}a{color:var(--gold2)}
header{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px clamp(16px,5vw,64px);flex-wrap:wrap}header a.logo{display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--text);font:600 14px Manrope;letter-spacing:.5em}header svg{width:38px}
header nav{display:flex;flex-wrap:wrap;gap:8px}header nav a{font:400 12px Manrope;color:var(--muted);text-decoration:none;border:1px solid var(--line);padding:5px 10px}header nav a[aria-current]{color:var(--gold2);border-color:var(--gold)}
main{max-width:860px;margin:0 auto;padding:30px clamp(16px,5vw,40px) 60px}.k{font:400 12px Manrope;letter-spacing:.2em;color:var(--gold)}
h1{font:500 clamp(30px,5vw,50px)/1.2 Manrope,serif;margin:16px 0 20px;color:#fff}h1 span{color:var(--gold2)}.lead{font-size:19px;color:#d5ddee;margin-bottom:22px}
.answer{border:1px solid var(--line);background:rgba(217,184,120,.06);padding:18px 20px;margin:0 0 30px}.answer b{display:block;font-size:12px;letter-spacing:.15em;color:var(--gold);margin-bottom:6px}
h2{font:600 clamp(22px,3vw,28px)/1.3 Manrope;color:#fff;margin:36px 0 12px}p{margin:0 0 16px;color:#c9d2e4}ul,ol{margin:0 0 16px;padding-inline-start:22px;color:#c9d2e4}li{margin:6px 0}b{color:#fff;font-weight:600}
.tw{overflow-x:auto;margin:6px 0 22px}table{border-collapse:collapse;width:100%;font-size:15px;min-width:560px}th,td{border-bottom:1px solid var(--line2);padding:10px 12px;text-align:start;color:#c9d2e4}th{font-size:12px;color:var(--gold);font-weight:400}
.note{font-size:14px;color:var(--muted);border-inline-start:1px solid var(--line);padding-inline-start:14px;margin:26px 0}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}.btns a{font:600 13px Manrope;padding:12px 18px;border:1px solid var(--gold);color:var(--gold2);text-decoration:none}.btns a.ana{background:var(--gold);color:var(--ink)}
.num{direction:ltr;unicode-bidi:isolate;display:inline-block}
footer{border-top:1px solid var(--line2);padding:26px clamp(16px,5vw,64px);font:400 12px/1.9 Manrope;color:var(--muted);display:flex;flex-wrap:wrap;gap:8px 30px;justify-content:space-between}footer a{color:var(--muted)}`;

export const N = s => `<span class="num">${s}</span>`;

const T = {
  ar: {
    dir: 'rtl', hash: 'ar', loc: 'ar',
    title: 'نكسيرا بورت NEXERA PORT: شقق للبيع في بنديك، إسطنبول',
    desc: 'NEXERA PORT مشروع سكني لشركة نكسيرا للإنشاءات (NEXERA İnşaat) في حي إسنيالي، بنديك، على الجانب الآسيوي من إسطنبول: بلوك A من 8 طوابق وبلوك B من 5 طوابق، شقق 1+1 و2+1 بمساحة إجمالية 44–84 م². أسعار قائمة 22.11.2026 من 3.84 إلى 7.48 مليون ليرة تركية شاملة الضريبة؛ دفعة أولى 50% والباقي على 36 أو 24 أو 12 شهرًا بدون فوائد.',
    kicker: 'NEXERA PORT · بنديك / إسنيالي · إسطنبول',
    h1: 'NEXERA PORT: <span>شقق للبيع في بنديك، إسطنبول.</span>',
    lead: 'NEXERA PORT مشروع سكني من بلوكين تطوّره شركة نكسيرا للإنشاءات (NEXERA İnşaat) في حي إسنيالي بمنطقة بنديك على الجانب الآسيوي من إسطنبول. الشقق معروضة للبيع: اختر الشقة على مخطط المبنى واطّلع على سعرها وخطة الدفع في صفحة <a href="/port/#ar">nexeralive.com/port</a> باللغة العربية.',
    shortH: 'الإجابة المختصرة',
    answer: `NEXERA PORT مشروع سكني معروض للبيع لشركة نكسيرا للإنشاءات في إسنيالي، بنديك، إسطنبول. تضم قائمة الأسعار بتاريخ ${N('22.11.2026')} عدد ${N('101')} شقة في بلوكين، منها شقتان محجوزتان: شقق بغرفة نوم واحدة (1+1) بمساحة إجمالية ${N('44–52')} م²، وشقق بغرفتي نوم (2+1) بمساحة إجمالية ${N('63–84')} م²، وأسعار القائمة من ${N('3.84')} إلى ${N('7.48')} مليون ليرة تركية شاملة ضريبة القيمة المضافة. الدفع: دفعة أولى ${N('50%')} والباقي على ${N('36')} أو ${N('24')} أو ${N('12')} شهرًا بدون فوائد، أو خصم ${N('20%')} عند الدفع نقدًا. لم تصدر رخصة البناء بعد.`,
    h2a: 'لمحة عن المشروع',
    list: [
      '<b>الموقع:</b> حي إسنيالي، بنديك، إسطنبول (الجانب الآسيوي).',
      '<b>البلوكات:</b> بلوك A من 8 طوابق، وبلوك B من 5 طوابق. موقف سيارات وملجأ في الطابق السفلي؛ موقف لسيارة واحدة لكل شقة.',
      '<b>أنواع الشقق:</b> 1+1 (غرفة نوم وصالة) و2+1 (غرفتا نوم وصالة). شقق مطلة على الحديقة أو الطريق أو جهة المطار، وشقق زاوية.',
      '<b>المقاول والمطوّر:</b> نكسيرا للإنشاءات (Nexera İnşaat Limited Şirketi)، إسطنبول، منذ 2015.',
      '<b>رخصة البناء:</b> لم تصدر رخصة البناء للمشروع بعد. راجعوا العقد وشروط الدفع مع محامٍ مستقل قبل التوقيع، واسألونا عن الوضع الحالي.'
    ],
    h2b: 'نطاقات الأسعار (قائمة 22.11.2026)',
    th: ['البلوك', 'النوع', 'المساحة الإجمالية', 'سعر القائمة (شامل الضريبة)'],
    rows: [['بلوك A (8 طوابق)', '1+1', '46–52 م²', '3.98 – 4.64 مليون ليرة'], ['بلوك A (8 طوابق)', '2+1', '63–84 م²', '5.46 – 7.48 مليون ليرة'], ['بلوك B (5 طوابق)', '1+1', '44 م²', '3.84 – 4.08 مليون ليرة'], ['بلوك B (5 طوابق)', '2+1', '73–76 م²', '6.37 – 6.84 مليون ليرة']],
    afterT: 'يرتفع سعر المتر المربع كلما ارتفع الطابق. تُعرض أسعار كل شقة وطابقها وواجهتها، والشقق المحجوزة أو المباعة، بشكل محدّث في <a href="/port/#ar">صفحة اختيار الشقة</a>. المبالغ بالدولار هناك محسوبة بسعر صرف اليوم وهي للعلم فقط.',
    h2c: 'خيارات الدفع',
    pay: ['<b>نقدًا:</b> خصم 20% من سعر القائمة.', '<b>بالتقسيط:</b> دفعة أولى 50%، والباقي على 36 أو 24 أو 12 شهرًا <b>بدون فوائد</b>. لا تُضاف فوائد أو رسوم تقسيط إلى المبلغ المتبقي: مجموع الأقساط يساوي المبلغ المتبقي تمامًا. أقساط الليرة ليست متساوية، بل تزداد على مراحل كل 6 أشهر (أقل في البداية وأعلى في النهاية)، وكل قسط مبيَّن في خطة الدفع.', '<b>العربون:</b> 5% من السعر، يُخصم من الدفعة الأولى.', 'رسوم الطابو والكاتب العدل وتكاليف الاشتراكات (الكهرباء والماء وغيرها) على المشتري.'],
    h2d: 'المشترون الأجانب والجنسية',
    cit: 'يمكن للمواطنين الأجانب الشراء في NEXERA PORT، وقوائم الأسعار وخطط الدفع متوفرة بالعربية. خطوات الشراء في <a href="/ar/buying-property-in-istanbul/">دليل الشراء للأجانب</a>. أما ما إذا كان شراء معيّن يمكن أن يدعم طلب الجنسية التركية عن طريق الاستثمار العقاري فيعتمد على شروط رسمية — مثل القيمة التقديرية للعقار وطريقة الدفع والشرح المسجّل في سند الملكية — ويُدرس لكل حالة على حدة. <b>اسألونا عن الأهلية.</b> نكسيرا شركة تطوير وبناء، وليست مكتب محاماة ولا مستشارًا للجنسية؛ للاطلاع على القواعد الرسمية راجعوا <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">المديرية العامة للطابو والمساحة</a> و<a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">المديرية العامة للنفوس والجنسية</a>، واستعينوا بمحامٍ مستقل لحالتكم.',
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
    answer: 'NEXERA PORT — жилой проект NEXERA İnşaat в продаже в Эсеньялы, Пендик, Стамбул. В прайс-листе от 22.11.2026 — 101 квартира в двух блоках, 2 из них забронированы: однокомнатные (1+1) общей площадью 44–52 м² и двухкомнатные (2+1) общей площадью 63–84 м²; цены по прайс-листу 3,84–7,48 млн турецких лир с НДС. Оплата: первый взнос 50% и остаток на 36, 24 или 12 месяцев без процентов, либо скидка 20% при полной оплате. Разрешение на строительство ещё не получено.',
    h2a: 'О проекте',
    list: [
      '<b>Расположение:</b> район Эсеньялы, Пендик, Стамбул (азиатская сторона).',
      '<b>Блоки:</b> блок A — 8 этажей, блок B — 5 этажей. На подземном этаже — парковка и убежище; одно машино-место на каждую квартиру.',
      '<b>Типы квартир:</b> 1+1 (спальня и гостиная) и 2+1 (две спальни и гостиная). Квартиры с видом на сад, дорогу или в сторону аэропорта, угловые квартиры.',
      '<b>Строительный подрядчик и застройщик:</b> NEXERA İnşaat (Nexera İnşaat Limited Şirketi), Стамбул, с 2015 года.',
      '<b>Разрешение на строительство:</b> ещё не получено. До подписания проверьте договор и условия оплаты с независимым юристом и уточните у нас текущий статус.'
    ],
    h2b: 'Цены (прайс-лист от 22.11.2026)',
    th: ['Блок', 'Тип', 'Общая площадь', 'Цена по прайсу (с НДС)'],
    rows: [['Блок A (8 этажей)', '1+1', '46–52 м²', '3,98 – 4,64 млн лир'], ['Блок A (8 этажей)', '2+1', '63–84 м²', '5,46 – 7,48 млн лир'], ['Блок B (5 этажей)', '1+1', '44 м²', '3,84 – 4,08 млн лир'], ['Блок B (5 этажей)', '2+1', '73–76 м²', '6,37 – 6,84 млн лир']],
    afterT: 'Цена за м² растёт с этажом. Цена, этаж и сторона каждой квартиры, а также забронированные и проданные квартиры показаны в актуальном виде на <a href="/port/#ru">странице выбора квартиры</a>. Суммы в долларах там рассчитаны по курсу дня и носят справочный характер.',
    h2c: 'Варианты оплаты',
    pay: ['<b>Полная оплата:</b> скидка 20% от цены по прайс-листу.', '<b>Рассрочка:</b> первый взнос 50%, остаток на 36, 24 или 12 месяцев <b>без процентов</b>. К остатку не добавляются проценты или наценка за рассрочку: сумма платежей точно равна остатку. Платежи в лирах не равные — они ступенчато растут каждые 6 месяцев (в начале меньше, в конце больше); каждый платёж указан в графике.', '<b>Задаток:</b> 5% от цены, засчитывается в первый взнос.', 'Пошлину за тапу (свидетельство о праве собственности), нотариальные расходы и подключение коммунальных услуг оплачивает покупатель.'],
    h2d: 'Иностранные покупатели и гражданство',
    cit: 'Иностранные граждане могут покупать квартиры в NEXERA PORT; прайс-листы и планы оплаты есть на русском языке. Порядок покупки описан в <a href="/ru/buying-property-in-istanbul/">руководстве для иностранцев</a>. Может ли конкретная покупка стать основанием для заявления на турецкое гражданство за инвестиции в недвижимость, зависит от официальных условий — оценочной стоимости, способа оплаты и отметки в тапу — и проверяется в каждом случае отдельно. <b>Спросите нас о соответствии.</b> NEXERA — девелопер и застройщик, а не юридическая фирма и не консультант по гражданству; официальные правила смотрите на сайтах <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">Главного управления земельного кадастра (TKGM)</a> и <a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">Главного управления по делам населения и гражданства (NVİ)</a>, а по своему случаю обратитесь к независимому юристу.',
    h2e: 'Документы',
    docs: '<a href="/port/pdf/NEXERA_PORT_Price_List_RU.pdf">Прайс-лист (PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_RU.pdf">Планы оплаты (PDF)</a>',
    note: 'Цены из прайс-листа от 22.11.2026, включая НДС. Изображения и схема носят иллюстративный характер и уточняются архитектурным проектом. NEXERA оставляет за собой право изменять цены и условия. Срок сдачи на этой странице не указан — уточняйте у нас. Страница не содержит обещаний доходности или роста стоимости.',
    contact: 'Информация и просмотры',
    btn: 'Выбрать квартиру', home: 'Главная',
    foot: 'NEXERA İnşaat · Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B, Картал / Стамбул'
  },
  fa: {
    dir: 'rtl', hash: 'fa', loc: 'fa',
    title: 'NEXERA PORT: آپارتمان‌های فروشی در پندیک، استانبول',
    desc: 'NEXERA PORT پروژهٔ مسکونی شرکت NEXERA İnşaat در محلهٔ اسن‌یالی، پندیک، در بخش آسیایی استانبول است: بلوک A با ۸ طبقه و بلوک B با ۵ طبقه، آپارتمان‌های ۱+۱ و ۲+۱ با متراژ ناخالص ۴۴ تا ۸۴ متر مربع. قیمت‌های فهرست ۲۲.۱۱.۲۰۲۶ از ۳٫۸۴ تا ۷٫۴۸ میلیون لیر با احتساب مالیات؛ ۵۰٪ پیش‌پرداخت و باقی‌مانده در ۳۶، ۲۴ یا ۱۲ ماه بدون بهره.',
    kicker: 'NEXERA PORT · پندیک / اسن‌یالی · استانبول',
    h1: 'NEXERA PORT: <span>آپارتمان‌های فروشی در پندیک، استانبول.</span>',
    lead: 'NEXERA PORT یک پروژهٔ مسکونی دوبلوکی است که شرکت NEXERA İnşaat در محلهٔ اسن‌یالی منطقهٔ پندیک، در بخش آسیایی استانبول، توسعه می‌دهد. واحدها در حال فروش‌اند: واحد خود را روی نقشهٔ ساختمان انتخاب کنید و قیمت و برنامهٔ پرداخت آن را در <a href="/port/#fa">nexeralive.com/port</a> به فارسی ببینید.',
    shortH: 'پاسخ کوتاه',
    answer: `NEXERA PORT پروژهٔ مسکونی در حال فروش شرکت NEXERA İnşaat در اسن‌یالی، پندیک، استانبول است. فهرست قیمت ${N('22.11.2026')} شامل ${N('101')} واحد در دو بلوک است که ${N('2')} واحد آن رزرو شده است: واحدهای یک‌خوابه (${N('1+1')}) با متراژ ناخالص ${N('44–52')} متر مربع و واحدهای دوخوابه (${N('2+1')}) با متراژ ناخالص ${N('63–84')} متر مربع؛ قیمت فهرست از ${N('3.84')} تا ${N('7.48')} میلیون لیر ترکیه با احتساب مالیات بر ارزش افزوده. پرداخت: ${N('50%')} پیش‌پرداخت و باقی‌مانده در ${N('36')}، ${N('24')} یا ${N('12')} ماه بدون بهره، یا ${N('20%')} تخفیف برای پرداخت نقدی. پروانهٔ ساخت هنوز صادر نشده است.`,
    h2a: 'پروژه در یک نگاه',
    list: [
      '<b>موقعیت:</b> محلهٔ اسن‌یالی، پندیک، استانبول (بخش آسیایی).',
      '<b>بلوک‌ها:</b> بلوک A با ۸ طبقه و بلوک B با ۵ طبقه. پارکینگ و پناهگاه در زیرزمین؛ یک جای پارک برای هر واحد.',
      '<b>نوع واحدها:</b> ۱+۱ (یک اتاق خواب و پذیرایی) و ۲+۱ (دو اتاق خواب و پذیرایی). واحدهای رو به باغ، خیابان یا سمت فرودگاه و واحدهای نبش.',
      '<b>پیمانکار و سازنده:</b> NEXERA İnşaat (Nexera İnşaat Limited Şirketi)، استانبول، از سال ۲۰۱۵.',
      '<b>پروانهٔ ساخت:</b> پروانهٔ ساخت پروژه هنوز صادر نشده است. پیش از امضا، قرارداد و شرایط پرداخت را با یک وکیل مستقل بررسی کنید و وضعیت فعلی را از ما بپرسید.'
    ],
    h2b: 'محدودهٔ قیمت‌ها (فهرست ۲۲.۱۱.۲۰۲۶)',
    th: ['بلوک', 'نوع', 'متراژ ناخالص', 'قیمت فهرست (با مالیات)'],
    rows: [['بلوک A (۸ طبقه)', '1+1', '46–52 m²', '3.98 – 4.64 M TRY'], ['بلوک A (۸ طبقه)', '2+1', '63–84 m²', '5.46 – 7.48 M TRY'], ['بلوک B (۵ طبقه)', '1+1', '44 m²', '3.84 – 4.08 M TRY'], ['بلوک B (۵ طبقه)', '2+1', '73–76 m²', '6.37 – 6.84 M TRY']],
    afterT: 'هر چه طبقه بالاتر باشد، قیمت هر متر مربع بیشتر است (M TRY = میلیون لیر ترکیه). قیمت، طبقه و نمای هر واحد و واحدهای رزروشده یا فروخته‌شده در <a href="/port/#fa">صفحهٔ انتخاب واحد</a> به‌روز نمایش داده می‌شود. مبالغ دلاری آن صفحه با نرخ روز محاسبه می‌شود و فقط برای اطلاع است.',
    h2c: 'روش‌های پرداخت',
    pay: ['<b>نقدی:</b> ۲۰٪ تخفیف از قیمت فهرست.', '<b>اقساطی:</b> ۵۰٪ پیش‌پرداخت و باقی‌مانده در ۳۶، ۲۴ یا ۱۲ ماه <b>بدون بهره</b>. هیچ بهره یا هزینهٔ اقساطی به مبلغ باقی‌مانده افزوده نمی‌شود: مجموع اقساط دقیقاً برابر مبلغ باقی‌مانده است. اقساط لیری برابر نیستند و هر ۶ ماه پله‌ای افزایش می‌یابند (در آغاز کمتر، در پایان بیشتر)؛ هر قسط در جدول پرداخت آمده است.', '<b>بیعانه:</b> ۵٪ قیمت که از پیش‌پرداخت کسر می‌شود.', 'هزینهٔ انتقال سند (تاپو)، دفتر اسناد رسمی و اشتراک آب، برق و گاز بر عهدهٔ خریدار است.'],
    h2d: 'خریداران خارجی و شهروندی',
    cit: 'اتباع خارجی می‌توانند در NEXERA PORT واحد بخرند؛ مراحل خرید را در <a href="/fa/buying-property-in-istanbul/">راهنمای خرید برای خارجی‌ها</a> توضیح داده‌ایم. اینکه یک خرید مشخص بتواند پشتوانهٔ درخواست شهروندی ترکیه از راه سرمایه‌گذاری ملکی باشد، به شرایط رسمی مانند ارزش کارشناسی، شیوهٔ پرداخت و قید ثبت‌شده در سند بستگی دارد و برای هر مورد جداگانه بررسی می‌شود. <b>دربارهٔ واجد شرایط بودن از ما بپرسید.</b> NEXERA سازنده است، نه دفتر حقوقی و نه مشاور شهروندی؛ قواعد رسمی را در <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">ادارهٔ کل ثبت اسناد و املاک ترکیه (TKGM)</a> و <a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">ادارهٔ کل ثبت احوال و شهروندی (NVİ)</a> ببینید و برای پروندهٔ خود با وکیل مستقل کار کنید.',
    h2e: 'اسناد',
    docs: '<a href="/port/pdf/NEXERA_PORT_Price_List_EN.pdf">فهرست قیمت (انگلیسی، PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_EN.pdf">برنامه‌های پرداخت (انگلیسی، PDF)</a>',
    note: 'قیمت‌ها از فهرست ۲۲.۱۱.۲۰۲۶ و با احتساب مالیات بر ارزش افزوده است. تصاویر و نقشه جنبهٔ نمایشی دارند و با پروژهٔ معماری نهایی می‌شوند. NEXERA حق تغییر قیمت‌ها و شرایط را برای خود محفوظ می‌دارد. تاریخ تحویل در این صفحه ذکر نشده است؛ برنامهٔ فعلی را از ما بپرسید. این صفحه هیچ وعده‌ای دربارهٔ بازده یا افزایش ارزش نمی‌دهد.',
    contact: 'اطلاعات و قرار بازدید',
    btn: 'انتخاب واحد', home: 'صفحهٔ اصلی',
    foot: 'NEXERA İnşaat · Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B، کارتال / استانبول'
  },
  de: {
    dir: 'ltr', hash: 'de', loc: 'de-DE',
    title: 'NEXERA PORT: Wohnungen zum Verkauf in Pendik, Istanbul',
    desc: 'NEXERA PORT ist das Wohnprojekt von NEXERA İnşaat in Esenyalı, Pendik, auf der asiatischen Seite Istanbuls: Block A mit 8 Etagen und Block B mit 5 Etagen, 1+1- und 2+1-Wohnungen mit 44–84 m² Bruttofläche. Listenpreise vom 22.11.2026: 3,84–7,48 Mio. TRY inkl. MwSt.; 50 % Anzahlung, Rest in 36, 24 oder 12 Monaten zinsfrei.',
    kicker: 'NEXERA PORT · PENDIK / ESENYALI · ISTANBUL',
    h1: 'NEXERA PORT: <span>Wohnungen zum Verkauf in Pendik, Istanbul.</span>',
    lead: 'NEXERA PORT ist ein Wohnprojekt mit zwei Blöcken, das NEXERA İnşaat im Viertel Esenyalı im Bezirk Pendik auf der asiatischen Seite Istanbuls entwickelt. Die Wohnungen sind im Verkauf: Wählen Sie Ihre Wohnung im Gebäudeplan und sehen Sie Preis und Zahlungsplan auf Deutsch unter <a href="/port/#de">nexeralive.com/port</a>.',
    shortH: 'Kurz gesagt',
    answer: 'NEXERA PORT ist das Wohnprojekt von NEXERA İnşaat in Esenyalı, Pendik, Istanbul, das sich im Verkauf befindet. Die Preisliste vom 22.11.2026 umfasst 101 Wohnungen in zwei Blöcken, 2 davon reserviert: Wohnungen mit einem Schlafzimmer (1+1) mit 44–52 m² brutto und mit zwei Schlafzimmern (2+1) mit 63–84 m² brutto, zu Listenpreisen von 3,84 bis 7,48 Mio. türkischen Lira inklusive MwSt. Zahlung: 50 % Anzahlung und der Rest in 36, 24 oder 12 Monaten zinsfrei, oder 20 % Rabatt bei vollständiger Zahlung auf einmal. Die Baugenehmigung wurde noch nicht erteilt.',
    h2a: 'Auf einen Blick',
    list: [
      '<b>Lage:</b> Viertel Esenyalı, Pendik, Istanbul (asiatische Seite).',
      '<b>Blöcke:</b> Block A mit 8 Etagen, Block B mit 5 Etagen. Parkgarage und Schutzraum im Untergeschoss; ein Stellplatz pro Wohnung.',
      '<b>Wohnungstypen:</b> 1+1 (ein Schlafzimmer und Wohnzimmer) und 2+1 (zwei Schlafzimmer und Wohnzimmer). Wohnungen zur Garten-, Straßen- oder Flughafenseite sowie Eckwohnungen.',
      '<b>Bauunternehmen und Bauträger:</b> NEXERA İnşaat (Nexera İnşaat Limited Şirketi), Istanbul, seit 2015.',
      '<b>Baugenehmigung:</b> Die Baugenehmigung (yapı ruhsatı) für das Projekt wurde noch nicht erteilt. Lassen Sie Vertrag und Zahlungsbedingungen vor der Unterschrift von einem unabhängigen Anwalt prüfen und fragen Sie uns nach dem aktuellen Stand.'
    ],
    h2b: 'Preisspannen (Preisliste vom 22.11.2026)',
    th: ['Block', 'Typ', 'Bruttofläche', 'Listenpreis (inkl. MwSt.)'],
    rows: [['Block A (8 Etagen)', '1+1', '46–52 m²', '3,98 – 4,64 Mio. TRY'], ['Block A (8 Etagen)', '2+1', '63–84 m²', '5,46 – 7,48 Mio. TRY'], ['Block B (5 Etagen)', '1+1', '44 m²', '3,84 – 4,08 Mio. TRY'], ['Block B (5 Etagen)', '2+1', '73–76 m²', '6,37 – 6,84 Mio. TRY']],
    afterT: 'Der Preis pro m² steigt mit der Etage. Preis, Etage und Ausrichtung jeder Wohnung sowie reservierte und verkaufte Wohnungen sehen Sie aktuell auf der <a href="/port/#de">Seite zur Wohnungsauswahl</a>. Die Dollarbeträge dort werden zum Tageskurs berechnet und dienen nur zur Information.',
    h2c: 'Zahlungsmöglichkeiten',
    pay: ['<b>Einmalzahlung:</b> 20 % Rabatt auf den Listenpreis.', '<b>Ratenzahlung:</b> 50 % Anzahlung, der Rest in 36, 24 oder 12 Monaten <b>zinsfrei</b>. Auf den Restbetrag werden keine Zinsen oder Ratenzuschläge erhoben: Die Raten ergeben zusammen genau den Restbetrag. Die Lira-Raten sind nicht gleich hoch, sondern steigen alle 6 Monate stufenweise (anfangs niedriger, am Ende höher); jede Rate steht im Zahlungsplan.', '<b>Reservierungsbetrag:</b> 5 % des Preises, wird von der Anzahlung abgezogen.', 'Grundbuchgebühr (Tapu), Notarkosten und Anschlusskosten (Strom, Wasser usw.) trägt der Käufer.'],
    h2d: 'Ausländische Käufer und Staatsbürgerschaft',
    cit: 'Ausländische Staatsangehörige können bei NEXERA PORT kaufen; Preislisten und Zahlungspläne gibt es auf Englisch, Arabisch und Russisch. Die Schritte des Kaufs erklärt unser <a href="/de/buying-property-in-istanbul/">Leitfaden für ausländische Käufer</a>. Ob ein bestimmter Kauf einen Antrag auf die türkische Staatsbürgerschaft durch Immobilieninvestition stützen kann, hängt von amtlichen Bedingungen ab – etwa dem Schätzwert, der Zahlungsweise und dem Vermerk im Grundbuch – und wird im Einzelfall geprüft. <b>Fragen Sie uns nach der Eignung.</b> NEXERA ist Projektentwickler und Bauunternehmen, keine Anwaltskanzlei und keine Staatsbürgerschaftsberatung; die amtlichen Regeln finden Sie bei der <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">Generaldirektion für Grundbuch und Kataster (TKGM)</a> und der <a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">Generaldirektion für Bevölkerungs- und Staatsangehörigkeitsangelegenheiten (NVİ)</a>; für Ihren Fall wenden Sie sich an einen unabhängigen Anwalt.',
    h2e: 'Dokumente',
    docs: '<a href="/port/pdf/NEXERA_PORT_Price_List_EN.pdf">Preisliste (Englisch, PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_EN.pdf">Zahlungspläne (Englisch, PDF)</a>',
    note: 'Preise aus der Liste vom 22.11.2026, inklusive MwSt. Bilder und Gebäudeplan sind unverbindlich und werden mit dem Architekturprojekt festgelegt. NEXERA behält sich Änderungen von Preisen und Bedingungen vor. Ein Übergabetermin wird auf dieser Seite nicht genannt; fragen Sie uns nach dem aktuellen Zeitplan. Diese Seite verspricht weder Rendite noch Wertsteigerung.',
    contact: 'Informationen und Besichtigungen',
    btn: 'Wohnung wählen', home: 'Startseite',
    foot: 'NEXERA İnşaat · Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B, Kartal / Istanbul'
  },
  fr: {
    dir: 'ltr', hash: 'fr', loc: 'fr-FR',
    title: 'NEXERA PORT : appartements à vendre à Pendik, Istanbul',
    desc: 'NEXERA PORT est le projet résidentiel de NEXERA İnşaat à Esenyalı, Pendik, sur la rive asiatique d’Istanbul : bloc A de 8 étages et bloc B de 5 étages, appartements 1+1 et 2+1 de 44 à 84 m² bruts. Prix catalogue au 22.11.2026 : de 3,84 à 7,48 millions TRY TTC ; apport de 50 %, solde sur 36, 24 ou 12 mois sans intérêts.',
    kicker: 'NEXERA PORT · PENDIK / ESENYALI · ISTANBUL',
    h1: 'NEXERA PORT : <span>appartements à vendre à Pendik, Istanbul.</span>',
    lead: 'NEXERA PORT est un projet résidentiel de deux blocs développé par NEXERA İnşaat dans le quartier d’Esenyalı, à Pendik, sur la rive asiatique d’Istanbul. Les appartements sont en vente : choisissez votre logement sur le plan de l’immeuble et consultez son prix et son plan de paiement en français sur <a href="/port/#fr">nexeralive.com/port</a>.',
    shortH: 'En bref',
    answer: 'NEXERA PORT est le projet résidentiel de NEXERA İnşaat en vente à Esenyalı, Pendik, Istanbul. La liste de prix du 22.11.2026 compte 101 appartements répartis sur deux blocs, dont 2 réservés : des appartements d’une chambre (1+1) de 44 à 52 m² bruts et de deux chambres (2+1) de 63 à 84 m² bruts, à des prix catalogue de 3,84 à 7,48 millions de livres turques TTC. Paiement : apport de 50 % et solde sur 36, 24 ou 12 mois sans intérêts, ou remise de 20 % pour un paiement comptant intégral. Le permis de construire n’a pas encore été délivré.',
    h2a: 'En un coup d’œil',
    list: [
      '<b>Emplacement :</b> quartier d’Esenyalı, Pendik, Istanbul (rive asiatique).',
      '<b>Blocs :</b> bloc A de 8 étages, bloc B de 5 étages. Parking et abri au sous-sol ; une place de parking par appartement.',
      '<b>Types d’appartements :</b> 1+1 (une chambre et un séjour) et 2+1 (deux chambres et un séjour). Appartements côté jardin, côté rue ou côté aéroport, et appartements d’angle.',
      '<b>Entreprise de construction et promoteur :</b> NEXERA İnşaat (Nexera İnşaat Limited Şirketi), Istanbul, depuis 2015.',
      '<b>Permis de construire :</b> le permis de construire (yapı ruhsatı) du projet n’a pas encore été délivré. Faites vérifier le contrat et les conditions de paiement par un avocat indépendant avant de signer, et demandez-nous où en est le dossier.'
    ],
    h2b: 'Fourchettes de prix (liste du 22.11.2026)',
    th: ['Bloc', 'Type', 'Surface brute', 'Prix catalogue (TTC)'],
    rows: [['Bloc A (8 étages)', '1+1', '46–52 m²', '3,98 – 4,64 M TRY'], ['Bloc A (8 étages)', '2+1', '63–84 m²', '5,46 – 7,48 M TRY'], ['Bloc B (5 étages)', '1+1', '44 m²', '3,84 – 4,08 M TRY'], ['Bloc B (5 étages)', '2+1', '73–76 m²', '6,37 – 6,84 M TRY']],
    afterT: 'Le prix au m² augmente avec l’étage (M TRY = millions de livres turques). Le prix, l’étage et l’orientation de chaque appartement, ainsi que les logements réservés ou vendus, sont affichés à jour sur la <a href="/port/#fr">page de sélection des appartements</a>. Les montants en dollars y sont calculés au taux du jour et donnés à titre indicatif.',
    h2c: 'Modalités de paiement',
    pay: ['<b>Comptant :</b> remise de 20 % sur le prix catalogue.', '<b>Paiement échelonné :</b> apport de 50 %, solde sur 36, 24 ou 12 mois <b>sans intérêts</b>. Aucun intérêt ni frais d’échelonnement n’est ajouté au solde : la somme des mensualités est exactement égale au solde. Les mensualités en livres ne sont pas égales : elles augmentent par paliers tous les 6 mois (plus faibles au début, plus élevées à la fin) ; chacune figure dans le plan de paiement.', '<b>Acompte de réservation :</b> 5 % du prix, déduit de l’apport.', 'Les droits de titre de propriété (tapu), les frais de notaire et les raccordements (électricité, eau, etc.) sont à la charge de l’acheteur.'],
    h2d: 'Acheteurs étrangers et citoyenneté',
    cit: 'Les ressortissants étrangers peuvent acheter à NEXERA PORT ; les listes de prix et les plans de paiement sont disponibles en anglais, en arabe et en russe. Les étapes de l’achat sont décrites dans notre <a href="/fr/buying-property-in-istanbul/">guide pour les acheteurs étrangers</a>. Qu’un achat donné puisse appuyer une demande de citoyenneté turque par investissement immobilier dépend de conditions officielles — valeur d’expertise, mode de paiement, mention portée au titre de propriété — et s’examine au cas par cas. <b>Interrogez-nous sur l’éligibilité.</b> NEXERA est promoteur et constructeur, ni cabinet d’avocats ni conseil en citoyenneté ; pour les règles officielles, consultez la <a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">Direction générale du registre foncier et du cadastre (TKGM)</a> et la <a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">Direction générale de la population et de la citoyenneté (NVİ)</a>, et faites-vous accompagner par un avocat indépendant pour votre situation.',
    h2e: 'Documents',
    docs: '<a href="/port/pdf/NEXERA_PORT_Price_List_EN.pdf">Liste de prix (anglais, PDF)</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_EN.pdf">Plans de paiement (anglais, PDF)</a>',
    note: 'Prix issus de la liste du 22.11.2026, TVA incluse. Les visuels et le plan sont indicatifs et seront arrêtés avec le projet architectural. NEXERA se réserve le droit de modifier les prix et les conditions. Aucune date de livraison n’est indiquée sur cette page ; demandez-nous le calendrier actuel. Cette page ne promet ni rendement ni plus-value.',
    contact: 'Informations et visites',
    btn: 'Choisir un appartement', home: 'Accueil',
    foot: 'NEXERA İnşaat · Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B, Kartal / Istanbul'
  },
  zh: {
    dir: 'ltr', hash: 'zh', loc: 'zh-CN',
    title: 'NEXERA PORT：伊斯坦布尔彭迪克（Pendik）在售公寓',
    desc: 'NEXERA PORT 是 NEXERA İnşaat 在伊斯坦布尔亚洲区彭迪克（Pendik）Esenyalı 街区开发的住宅项目：A 座 8 层、B 座 5 层，1+1 和 2+1 公寓，建筑面积 44–84 平方米。2026年11月22日价格表标价 384 万至 748 万土耳其里拉（含增值税）；首付 50%，余款 36、24 或 12 个月免息分期。',
    kicker: 'NEXERA PORT · PENDIK / ESENYALI · 伊斯坦布尔',
    h1: 'NEXERA PORT：<span>伊斯坦布尔彭迪克在售公寓。</span>',
    lead: 'NEXERA PORT 是 NEXERA İnşaat 在伊斯坦布尔亚洲区彭迪克（Pendik）Esenyalı 街区开发的两栋楼住宅项目。公寓正在销售：您可以在 <a href="/port/#zh">nexeralive.com/port</a> 的楼栋示意图上选择公寓，并用中文查看价格和付款方案。',
    shortH: '简要回答',
    answer: 'NEXERA PORT 是 NEXERA İnşaat 位于伊斯坦布尔彭迪克 Esenyalı 的在售住宅项目。2026年11月22日价格表共列出两栋楼的 101 套公寓，其中 2 套已预订：一室一厅（1+1）建筑面积 44–52 平方米，两室一厅（2+1）建筑面积 63–84 平方米，标价 384 万至 748 万土耳其里拉（含增值税）。付款方式：首付 50%，余款 36、24 或 12 个月免息分期；或一次性全款付清，享受 20% 优惠。建筑许可证尚未取得。',
    h2a: '项目概览',
    list: [
      '<b>位置：</b>伊斯坦布尔彭迪克 Esenyalı 街区（亚洲区）。',
      '<b>楼栋：</b>A 座 8 层，B 座 5 层。地下室设停车场和避难所；每套公寓配一个车位。',
      '<b>户型：</b>1+1（一室一厅）和 2+1（两室一厅）。有朝向花园、道路或机场一侧的公寓，以及转角公寓。',
      '<b>建筑承包商和开发商：</b>NEXERA İnşaat（Nexera İnşaat Limited Şirketi），伊斯坦布尔，成立于 2015 年。',
      '<b>建筑许可证：</b>本项目的建筑许可证（yapı ruhsatı）尚未取得。签约前请让独立律师审核合同和付款条款，并向我们询问最新进展。'
    ],
    h2b: '价格区间（2026年11月22日价格表）',
    th: ['楼栋', '户型', '建筑面积', '标价（含增值税）'],
    rows: [['A 座（8 层）', '1+1', '46–52 m²', '398 万 – 464 万里拉'], ['A 座（8 层）', '2+1', '63–84 m²', '546 万 – 748 万里拉'], ['B 座（5 层）', '1+1', '44 m²', '384 万 – 408 万里拉'], ['B 座（5 层）', '2+1', '73–76 m²', '637 万 – 684 万里拉']],
    afterT: '楼层越高，每平方米单价越高。每套公寓的价格、楼层和朝向，以及已预订或已售出的公寓，都会在<a href="/port/#zh">选房页面</a>实时显示。该页面的美元金额按当日汇率计算，仅供参考。',
    h2c: '付款方式',
    pay: ['<b>一次性付款：</b>按标价优惠 20%。', '<b>分期付款：</b>首付 50%，余款分 36、24 或 12 个月支付，<b>免息</b>。余款不加收利息或分期费用：各期付款合计正好等于余款。里拉分期金额并不相同，每 6 个月阶梯式递增（前期较低、后期较高），每期金额均列在付款计划中。', '<b>定金：</b>房价的 5%，从首付中扣除。', '地契（Tapu）过户费、公证费以及水电燃气等开通费用由买方承担。'],
    h2d: '外国买家与入籍',
    cit: '外国公民可以购买 NEXERA PORT 的公寓；价格表和付款方案有英文、阿拉伯文和俄文版本。购房步骤请见我们的<a href="/zh/buying-property-in-istanbul/">外国买家购房指南</a>。某一笔具体购房能否用于申请以房产投资入籍土耳其，取决于官方条件——例如评估价值、付款方式以及地契上的备注——需要逐案核查。<b>是否符合条件，请向我们咨询。</b>NEXERA 是开发商和施工方，不是律师事务所，也不是入籍顾问；官方规定请查阅<a href="https://www.tkgm.gov.tr/" rel="noopener" target="_blank">土耳其土地登记和地籍总局（TKGM）</a>和<a href="https://www.nvi.gov.tr/" rel="noopener" target="_blank">人口和公民事务总局（NVİ）</a>，并就您的个人情况咨询独立律师。',
    h2e: '文件',
    docs: '<a href="/port/pdf/NEXERA_PORT_Price_List_EN.pdf">价格表（英文，PDF）</a> · <a href="/port/pdf/NEXERA_PORT_Price_Plan_EN.pdf">付款方案（英文，PDF）</a>',
    note: '价格来自 2026年11月22日价格表，含增值税。图片和楼栋示意图仅供参考，以最终建筑设计方案为准。NEXERA 保留调整价格和条款的权利。本页未注明交房日期，请向我们询问当前进度。本页不承诺任何收益或升值。',
    contact: '咨询和看房',
    btn: '选择公寓', home: '首页',
    foot: 'NEXERA İnşaat · Yakacık Çarşı Mah. Rota Sk. B Blok No:1 B, Kartal / 伊斯坦布尔'
  }
};

function page(lang){
  const t = T[lang], url = SITE + `/${lang}/nexera-port/`;
  const ld = [{ '@type': ORG['@type'], '@id': ORG['@id'] }, ...ldPort('en'),
    { '@type': 'WebPage', '@id': url + '#sayfa', url, name: t.title, description: t.desc, inLanguage: lang, dateModified: GUN, about: { '@id': SITE + '/port/#nexera-port' }, publisher: { '@id': ORG['@id'] }, isPartOf: { '@id': SITE + '/#site' } }];
  const nav = ALT.map(([l, u]) => `<a href="${u.replace(SITE, '')}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${{ tr: 'TR', en: 'EN', ar: 'AR', ru: 'RU', fa: 'FA', de: 'DE', fr: 'FR', zh: '中文' }[l]}</a>`).join('');
  return `<!doctype html><html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.desc)}"><link rel="canonical" href="${url}">
${ALT.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('')}<link rel="alternate" hreflang="x-default" href="${SITE}/en/nexera-port/">
<meta name="theme-color" content="#050b18"><meta property="og:type" content="website"><meta property="og:site_name" content="NEXERA"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og-nexera.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Cairo:wght@400;600&family=Vazirmatn:wght@400;600&display=swap" rel="stylesheet">
<style>${css}</style><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script><script src="/nx.js" defer></script></head>
<body data-proje="port"><header><a class="logo" href="/en/" aria-label="NEXERA">${LOGO}NEXERA</a><nav aria-label="Language">${nav}</nav></header>
<main><div class="k">${t.kicker}</div><h1>${t.h1}</h1><p class="lead">${t.lead}</p>
<div class="answer"><b>${t.shortH}</b><p>${t.answer}</p></div>
<div class="btns"><a class="ana" href="/port/#${t.hash}">${t.btn} →</a><a href="https://wa.me/902162350738">WhatsApp</a></div>
<h2>${t.h2a}</h2><ul>${t.list.map(x => `<li>${x}</li>`).join('')}</ul>
<h2>${t.h2b}</h2><div class="tw"><table><tr>${t.th.map(x => `<th>${x}</th>`).join('')}</tr>${t.rows.map(r => `<tr>${r.map((c, i) => `<td>${i ? N(c) : c}</td>`).join('')}</tr>`).join('')}</table></div><p>${t.afterT}</p>
<h2>${t.h2c}</h2><ul>${t.pay.map(x => `<li>${x}</li>`).join('')}</ul>
<h2>${t.h2d}</h2><p>${t.cit}</p>
<h2>${t.h2e}</h2><p>${t.docs}</p>
<p class="note">${t.note}</p>
<p>${t.contact}: <a href="tel:+902162350738">${N('+90 216 235 07 38')}</a> (WhatsApp) · <a href="tel:+905512720606">${N('+90 551 272 06 06')}</a> · <a href="mailto:info@nexeralive.com">info@nexeralive.com</a></p>
</main><footer><span>© ${new Date().getFullYear()} NEXERA İNŞAAT LTD. ŞTİ.</span><span>${t.foot}</span><span><a href="/en/privacy/">Privacy</a></span></footer></body></html>`;
}

for (const lang of ['ar', 'ru', 'fa', 'de', 'fr', 'zh']){
  const dir = OUT + lang + '/nexera-port/'; fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + 'index.html', page(lang)); console.log('/' + lang + '/nexera-port/');
}
