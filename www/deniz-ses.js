// Sesli asistan köprüsü: NEXERA İnşaat sayfalarındaki "ASİSTAN" paneline (app.*.js, #asForm) mikrofon ve sesli okuma ekler.
// Konuşma tanıma ve okuma tarayıcının kendi özellikleriyle yapılır; ses kaydı sunucuya gönderilmez.
(function () {
  'use strict';
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, TTS = window.speechSynthesis;
  if (!SR && !TTS) return;
  var L = (document.documentElement.lang || 'tr').slice(0, 2);
  var BCP = { tr: 'tr-TR', en: 'en-US', ar: 'ar-SA', ru: 'ru-RU', fa: 'fa-IR', de: 'de-DE', fr: 'fr-FR', zh: 'zh-CN' };
  var D = { ses: false, dil: '' }; try { D = JSON.parse(sessionStorage.getItem('nxSes') || 'null') || D; } catch (e) {}
  function kaydet() { try { sessionStorage.setItem('nxSes', JSON.stringify(D)); } catch (e) {} }
  function ev(e) { try { window.nxEv && window.nxEv(e); } catch (x) {} }
  function dilBul(t) {
    t = String(t || '');
    if (/[\u0600-\u06FF]/.test(t)) return /[پچژگکی]/.test(t) ? 'fa' : 'ar';
    if (/[\u0400-\u04FF]/.test(t)) return 'ru';
    if (/[\u4E00-\u9FFF]/.test(t)) return 'zh';
    var a = t.replace(/[çÇ]/g, 'c').replace(/[öÖ]/g, 'o').replace(/[üÜ]/g, 'u');
    if (/[ğışĞİŞ]/.test(t) || /\b(ve|bir|icin|nasil|merhaba|selam|daire|ev|ne|mi|mu|var|yok|evet|hayir|tamam|lutfen|haber|verin|istiyorum|fiyat|kac|bina|arayin|tesekkur)\b/i.test(a)) return 'tr';
    if (/[äöüß]/i.test(t) && /\b(und|ich|die|der|wie|ist)\b/i.test(t)) return 'de';
    if (/[éèêàç]/i.test(t) && /\b(le|la|les|et|est|je|vous)\b/i.test(t)) return 'fr';
    if (/^[\x00-\x7F\s]+$/.test(t) && /\b(the|is|are|what|how|can|could|i|you|my|do|does|want|buy|apartment|flat|price|hello|hi|yes|no|please|thanks|call|me)\b/i.test(t)) return 'en';
    return '';
  }
  var sesler = []; function sesleriAl() { try { sesler = TTS ? TTS.getVoices() : []; } catch (e) { sesler = []; } }
  if (TTS) { sesleriAl(); TTS.onvoiceschanged = sesleriAl; }
  function sesSec(dil) {
    var a = sesler.filter(function (v) { return (v.lang || '').toLowerCase().replace('_', '-').indexOf(dil) === 0; });
    return a.filter(function (v) { return /natural|neural|enhanced|premium|google|siri/i.test(v.name); })[0] || a[0] || null;
  }
  function temizle(t) { return String(t).replace(/https?:\/\/\S+/g, '').replace(/(^|\s)\/[\w\/-]+\/?/g, ' ').replace(/[*_#>`→]/g, '').replace(/\s+/g, ' ').trim(); }
  function kilitAc() { try { if (TTS && !kilitAc.ok) { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; TTS.speak(u); kilitAc.ok = 1; } } catch (e) {} }

  var MIC = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>';
  var SPK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';
  var css = '.nxs-b{flex:none;display:grid;place-items:center;width:40px;height:40px;margin-right:6px;border-radius:50%;border:1px solid rgba(217,184,120,.45);background:transparent;color:#f6dca6;cursor:pointer;padding:0}'
    + '.nxs-b.on{background:#d9b878;color:#040914;border-color:#d9b878}.nxs-b.dinle{animation:nxsP 1.2s ease-in-out infinite}'
    + '@keyframes nxsP{0%,100%{box-shadow:0 0 0 0 rgba(217,184,120,.55)}50%{box-shadow:0 0 0 8px rgba(217,184,120,0)}}'
    + '.nxs-spk{width:30px;height:30px;margin:0 6px 0 auto}';

  function kur(form) {
    if (form.__nxs) return; form.__nxs = 1;
    var input = form.querySelector('input,textarea'), log = document.getElementById('asLog'), panel = form.closest('[id]') || document.body;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var mic = null, spk = null, tanima = null, dinliyor = false, eller = false, okunan = new WeakSet();
    if (SR) {
      mic = document.createElement('button'); mic.type = 'button'; mic.className = 'nxs-b'; mic.innerHTML = MIC;
      mic.setAttribute('aria-label', 'Konuş / Speak'); mic.title = 'Konuş'; form.insertBefore(mic, form.querySelector('button'));
    }
    var x = document.getElementById('asX');
    if (TTS && x) {
      spk = document.createElement('button'); spk.type = 'button'; spk.className = 'nxs-b nxs-spk'; spk.innerHTML = SPK;
      spk.setAttribute('aria-label', 'Yanıtları sesli oku'); spk.title = 'Yanıtları sesli oku'; x.parentNode.insertBefore(spk, x);
      spk.onclick = function () { D.ses = !D.ses; kaydet(); spkGoster(); kilitAc(); if (!D.ses) TTS.cancel(); };
    }
    function spkGoster() { if (spk) { spk.classList.toggle('on', !!D.ses); spk.setAttribute('aria-pressed', D.ses ? 'true' : 'false'); } }
    spkGoster();
    function micGoster() { if (!mic) return; mic.classList.toggle('on', dinliyor); mic.classList.toggle('dinle', dinliyor); mic.setAttribute('aria-pressed', dinliyor ? 'true' : 'false'); if (input) input.placeholder = dinliyor ? 'Dinliyorum… konuşabilirsiniz' : 'Sorunuzu yazın…'; }
    function dinle() {
      if (!SR || dinliyor) return;
      try { TTS && TTS.cancel(); } catch (e) {}
      tanima = new SR(); tanima.lang = BCP[D.dil || L] || 'tr-TR'; tanima.interimResults = true; tanima.continuous = false;
      var son = '';
      tanima.onresult = function (e) { var y = ''; for (var i = 0; i < e.results.length; i++) y += e.results[i][0].transcript; son = y; if (input) input.value = y; };
      tanima.onerror = function (e) { dinliyor = false; micGoster(); if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { eller = window.__nxsEller = false; if (input) input.placeholder = 'Mikrofon izni verilmedi; yazarak sorabilirsiniz.'; } };
      tanima.onend = function () {
        dinliyor = false; micGoster(); var q = (son || '').trim();
        if (q) { D.dil = dilBul(q) || D.dil; kaydet(); if (input) input.value = q; form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true })); } else eller = window.__nxsEller = false;
      };
      try { tanima.start(); dinliyor = true; micGoster(); } catch (e) { dinliyor = false; micGoster(); }
    }
    function dur() { eller = window.__nxsEller = false; try { tanima && tanima.abort(); } catch (e) {} try { TTS && TTS.cancel(); } catch (e) {} dinliyor = false; micGoster(); }
    function hepsiOkundu() { if (log) [].forEach.call(log.querySelectorAll('.as-m.bot'), function (m) { okunan.add(m); clearTimeout(m.__nxsT); }); }
    if (mic) mic.onclick = function () { if (dinliyor) { dur(); return; } hepsiOkundu(); kilitAc(); if (TTS && !D.ses) { D.ses = true; kaydet(); spkGoster(); } eller = true; window.__nxsEller = true; ev('deniz_ses'); dinle(); };
    if (input) input.addEventListener('input', function () { if (!dinliyor) eller = window.__nxsEller = false; });
    if (x) x.addEventListener('click', dur);
    function oku(metin) {
      if (!D.ses || !TTS) { if (eller) dinle(); return; }
      try { TTS.cancel(); } catch (e) {}
      var dil = dilBul(metin) || D.dil || L, v = sesSec(dil), p = temizle(metin).match(/[^.!?。؟]+[.!?。؟]*/g) || [];
      p.forEach(function (c, i) {
        var u = new SpeechSynthesisUtterance(c.trim()); u.lang = BCP[dil] || dil; if (v) u.voice = v;
        if (i === p.length - 1) u.onend = function () { if (eller) setTimeout(dinle, 250); };
        TTS.speak(u);
      });
      if (!p.length && eller) dinle();
    }
    // yeni asistan yanıtlarını izle: yazma animasyonu bitince (metin 400 ms sabit kalınca) oku
    if (log) new MutationObserver(function () {
      var son = log.querySelector('.as-m.bot:last-child');
      if (!son || okunan.has(son) || son.querySelector('.as-dots')) return;
      clearTimeout(son.__nxsT); var once = son.textContent;
      son.__nxsT = setTimeout(function () { if (son.textContent === once && !okunan.has(son) && once.trim()) { okunan.add(son); oku(once); } }, 400);
    }).observe(log, { childList: true, subtree: true, characterData: true });
  }
  // sesli konuşmada sunucuya 'kısa ve okunabilir yanıt ver' bilgisini ekle
  var _f = window.fetch;
  if (_f) window.fetch = function (u, o) {
    try { if (window.__nxsEller && String(u).indexOf('/api/asistan') >= 0 && o && typeof o.body === 'string') { var b = JSON.parse(o.body); b.ses = true; o = Object.assign({}, o, { body: JSON.stringify(b) }); } } catch (e) {}
    return _f.apply(this, arguments.length > 1 ? [u, o] : arguments);
  };
  function ara() { var f = document.getElementById('asForm'); if (f) { kur(f); return true; } return false; }
  if (!ara()) { var mo = new MutationObserver(function () { if (ara()) mo.disconnect(); }); mo.observe(document.documentElement, { childList: true, subtree: true }); }
})();
