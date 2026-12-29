/* Atlas vlny – aplikace mapy a kalendáře.
   Data jsou v souborech data/*.csv (oddělovač středník). Kód není potřeba měnit při přidávání záznamů. */
{
  /* obrázek v hlavičce se mění podle ročního období (prosinec až únor je zima) */
  document.documentElement.dataset.obdobi = ['zima', 'jaro', 'leto', 'podzim'][Math.floor((new Date().getMonth() + 1) % 12 / 3)];

  const KATEGORIE = {
    chov:    { nazev: 'Farmy s vlnou', jeden: 'Farma s vlnou' },
    predeni: { nazev: 'Předení', jeden: 'Předení' },
    barveni: { nazev: 'Barvení', jeden: 'Barvení' },
    pradelna: { nazev: 'Přádelny', jeden: 'Přádelna' },
    tkani:   { nazev: 'Tkaní', jeden: 'Tkaní' },
    obchod:  { nazev: 'Obchody s vlnou', jeden: 'Obchod s vlnou' },
    ravelry: { nazev: 'Ravelry', jeden: 'Pletaři na Ravelry' },
    berani:  { nazev: 'Chovy beranů (CZ)', jeden: 'Chov plemenných beranů (CZ)' },
    akce:    { nazev: 'Akce', jeden: 'Akce' }
  };
  const IKONY = {
    chov: '<svg viewBox="0 0 24 24"><path d="M7.6 14.6a2.1 2.1 0 0 1-.4-4 2.3 2.3 0 0 1 3.3-2.3 2.5 2.5 0 0 1 4.3-.1 2.3 2.3 0 0 1 3.5 2 2.1 2.1 0 0 1-.4 4.2 2.2 2.2 0 0 1-3.2.9 2.4 2.4 0 0 1-3.9-.1 2.2 2.2 0 0 1-3.2-.6z"/><ellipse cx="5.6" cy="11.6" rx="1.7" ry="2.3" transform="rotate(-20 5.6 11.6)"/><path d="M4.6 9.8l-1.3-.6"/><path d="M10 15.6v3M15 15.6v3"/></svg>',
    predeni: '<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="6"/><circle cx="12" cy="10" r="1"/><path d="M12 4v12M6.8 7l10.4 6M17.2 7L6.8 13"/><path d="M9 15.3L7 20.5M15 15.3l2 5.2M6 20.5h12"/></svg>',
    pradelna: '<svg viewBox="0 0 24 24"><rect x="5.5" y="3.8" width="13" height="2.8" rx="1.2"/><rect x="5.5" y="17.4" width="13" height="2.8" rx="1.2"/><path d="M8 6.6v10.8M16 6.6v10.8M8 10.6l8-2M8 13.6l8-2M8 16.4l8-1.9"/></svg>',
    barveni: '<svg viewBox="0 0 24 24"><path d="M12 3.5c3.2 4 5.5 7 5.5 9.9a5.5 5.5 0 0 1-11 0c0-2.9 2.3-5.9 5.5-9.9z"/><path d="M8.5 13.5c1.2-.8 2.3-.8 3.5 0s2.3.8 3.5 0"/></svg>',
    tkani: '<svg viewBox="0 0 24 24"><rect x="5" y="4.5" width="14" height="15" rx="1.5"/><path d="M8.5 4.5v15M12 4.5v15M15.5 4.5v15"/><path d="M5 8.5h3.5M12 8.5h3.5M8.5 12h3.5M15.5 12H19M5 15.5h3.5M12 15.5h3.5"/></svg>',
    obchod: '<svg viewBox="0 0 24 24"><path d="M5 10h14l-1.1 9.2a1 1 0 0 1-1 .8H7.1a1 1 0 0 1-1-.8z"/><path d="M9 10V8a3 3 0 0 1 6 0v2"/><circle cx="12" cy="15" r="2.2"/><path d="M10.2 14.2c1 .3 2.4 1 3.4 2"/></svg>',
    ravelry: '<svg viewBox="0 0 24 24"><circle cx="10" cy="14" r="6.3"/><path d="M4.2 11.8c3.2-.4 7.3 1 10.3 4.3M4 15.3c2.9-.6 6.5.4 8.4 3.6M7.3 8.4c2.9 1.5 5.3 4.8 6 9.6"/><path d="M13.2 9.2L20 3.5"/><circle cx="20.3" cy="3.3" r=".9"/></svg>',
    berani: '<svg viewBox="0 0 24 24"><path d="M9 9.6c0 5 1 9 3 10.4 2-1.4 3-5.4 3-10.4-1.7-1.5-4.3-1.5-6 0z"/><path d="M9.2 9.4C8.2 4.8 2.9 5.2 2.8 10c-.1 4 4.8 4.8 5.2 1.8.2-1.5-1.6-2.2-2.4-1.1"/><path d="M14.8 9.4c1-4.6 6.3-4.2 6.4.6.1 4-4.8 4.8-5.2 1.8-.2-1.5 1.6-2.2 2.4-1.1"/></svg>',
    akce: '<svg viewBox="0 0 24 24"><rect x="4.5" y="6" width="15" height="13.5" rx="2.5"/><path d="M4.5 10.5h15M9 4v3.5M15 4v3.5"/><circle cx="12" cy="15" r="1.3"/></svg>'
  };
  const PORADI = ['chov', 'predeni', 'pradelna', 'barveni', 'tkani', 'obchod', 'akce', 'berani', 'ravelry'];
  /* Vrstva beranů je navíc: na začátku vypnutá a zapíná se nezávisle na ostatních. */
  const NAVIC = new Set(['ravelry', 'berani']);
  const ZAKLADNI = PORADI.filter((k) => !NAVIC.has(k));
  const vseZakladni = () => ZAKLADNI.every((k) => zapnute.has(k));

  const parametry = new URLSearchParams(location.search);
  /* Odkazy z newsletteru: ?akce=<id> otevře akci v kalendáři, ?akce=vse celý kalendář. Outlook část adresy za # zahazuje, proto parametr. */
  if (parametry.has('akce')) {
    const id = parametry.get('akce');
    history.replaceState(null, '', location.pathname + '#' + (!id || id === 'vse' ? 'akce' : 'karta-a-' + encodeURIComponent(id)));
  }
  const vlozeni = parametry.has('vlozeni');
  if (vlozeni) document.body.classList.add('vlozeni');

  /* ---------- měření kliknutí (GoatCounter, bez cookies) ----------
     Události vidí Jana v GoatCounteru mezi stránkami. Jména soukromých osob do nich nedáváme:
     části názvu, které začínají křestním jménem (např. „– Jana Nováková“, „(Iva)“), se vynechají. */
  const KRESTNI = new Set(('Adam Alena Alžběta Ana Andrea Anežka Anna Barbora Blanka Božena Dagmar Dana Daniela Denisa Dominika Eliška Ema Emílie Erika Eva Gabriela Hana Helena Irena Iva Ivana Jana Jarmila Jaroslava Jiřina Jitka Johana Kamila Karolína Kateřina Klára Kristýna Lada Lenka Libuše Lucie Ludmila Ľubica Magdaléna Marcela Marie Mária Markéta Marta Martina Michaela Milena Miroslava Monika Naděžda Natálie Nikola Olga Pavla Pavlína Petra Radka Renata Romana Simona Sylvia Silvia Soňa Stanislava Šárka Tereza Vendula Veronika Viera Vladimíra Vlasta Zdeňka Zuzana Žaneta Linda ' +
    'Aleš Antonín David Filip František Ivan Jakub Jan Ján Jaroslav Jindřich Jiří Josef Jozef Karel Ladislav Lukáš Marek Martin Matěj Matyáš Michal Milan Miroslav Ondřej Pavel Peter Petr Radek Roman Stanislav Štefan Tomáš Václav Vladimír Vojtěch Zdeněk').split(' '));
  function bezOsob(nazev) {
    return String(nazev || '').replace(/\([^)]*\)/g, (m) => KRESTNI.has(m.slice(1).split(/[\s)]/)[0]) ? '' : m)
      .split(/\s[–-]\s/).map((cast) => {
        const slova = cast.trim().split(/\s+/);
        const i = slova.findIndex((w) => KRESTNI.has(w));
        return i < 0 ? cast.trim() : slova.slice(0, i).join(' ');
      }).filter(Boolean).join(' – ').replace(/\s+/g, ' ').trim();
  }
  function jmenoUdalosti(z) {
    if (!z) return '';
    if (z.typ === 'ravelry' || z.typ === 'berani') return `${KATEGORIE[z.typ].jeden} – ${z.obec}`;
    if (z.typ === 'akce') return bezOsob(z.nazev) || 'Akce';
    const j = bezOsob(z.nazev);
    return j && !KRESTNI.has(String(z.nazev).trim().split(/\s+/)[0]) ? j : [z.kategorie ? KATEGORIE[z.kategorie[0]]?.jeden : 'E-shop', z.obec || z.odkud].filter(Boolean).join(' – ');
  }
  function zmer(nazev) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: nazev.slice(0, 200), title: nazev.slice(0, 200), event: true }); } catch (e) { /* měření nesmí rozbít web */ }
  }

  /* ---------- pomocné funkce ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bezpecnyOdkaz = (u) => /^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '';
  const bezDiakritiky = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const ikona = (k, velikost) => `<span class="ikona k-${k}"${velikost ? ` style="width:${velikost}px;height:${velikost}px"` : ''}>${IKONY[k] || ''}</span>`;

  function nactiCSV(text) {
    text = text.replace(/^﻿/, '');
    const prvni = text.split(/\r?\n/, 1)[0] || '';
    const odd = (prvni.match(/;/g) || []).length >= (prvni.match(/,/g) || []).length ? ';' : ',';
    const radky = []; let radek = [], pole = '', uvoz = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (uvoz) {
        if (c === '"' && text[i + 1] === '"') { pole += '"'; i++; }
        else if (c === '"') uvoz = false;
        else pole += c;
      } else if (c === '"' && pole === '') uvoz = true;
      else if (c === odd) { radek.push(pole); pole = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        radek.push(pole); radky.push(radek); radek = []; pole = '';
      } else pole += c;
    }
    if (pole !== '' || radek.length) { radek.push(pole); radky.push(radek); }
    const hlava = (radky.shift() || []).map((h) => h.trim().toLowerCase());
    return radky
      .filter((r) => r.some((x) => x.trim() !== ''))
      .map((r) => Object.fromEntries(hlava.map((h, i) => [h, (r[i] || '').trim()])));
  }

  function datum(s) {
    s = String(s || '').trim();
    let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    return null;
  }
  const cislo = (s) => { const n = parseFloat(String(s || '').replace(',', '.')); return Number.isFinite(n) ? n : null; };
  const MESICE = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'];
  const DNY = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];
  const fDatum = (d) => d ? `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}` : '';
  function fRozsah(a) {
    const od = a.od, d = a.do;
    if (!d || +d === +od) return `${DNY[od.getDay()]} ${fDatum(od)}`;
    if (od.getMonth() === d.getMonth() && od.getFullYear() === d.getFullYear()) return `${od.getDate()}.–${fDatum(d)}`;
    return `${fDatum(od)} – ${fDatum(d)}`;
  }
  const chovy = (n) => n + ' ' + (n === 1 ? 'chov' : (n >= 2 && n <= 4 ? 'chovy' : 'chovů'));
  const profily = (n) => n === 1 ? 'profil' : (n >= 2 && n <= 4 ? 'profily' : 'profilů');
  const dnes = new Date(); dnes.setHours(0, 0, 0, 0);

  /* ---------- stav ---------- */
  let zaznamy = [];
  const zapnute = new Set(ZAKLADNI);
  const pozadovane = (parametry.get('vrstvy') || '').split(',').map((x) => x.trim()).filter((x) => KATEGORIE[x]);
  if (pozadovane.length) { zapnute.clear(); pozadovane.forEach((x) => zapnute.add(x)); }
  let vybrany = null, hledany = '', archiv = false, ravelryDatum = null, beraniDatum = null;

  /* ---------- hlavička: když je menu pod názvem, přilepí se jen řádek s menu ---------- */
  const elHlavicka = document.querySelector('.hlavicka');
  const prilepHlavicku = () => {
    const menu = elHlavicka.querySelector('.menu'), znacka = elHlavicka.querySelector('.znacka');
    const podNazvem = menu.offsetTop >= znacka.offsetTop + znacka.offsetHeight;
    elHlavicka.style.setProperty('--hlavicka-top', podNazvem ? `${8 - menu.offsetTop}px` : '0px');
    document.documentElement.style.setProperty('--lista-top', `${elHlavicka.offsetHeight - (podNazvem ? menu.offsetTop - 8 : 0) - 1}px`);
  };
  /* ---------- lišta dlouhého seznamu: v kalendáři ukazuje měsíc, u e-shopů písmeno, a k tomu filtry sekce ---------- */
  const uzkyDispley = matchMedia('(max-width:900px)'), vyskaListy = () => uzkyDispley.matches ? 54 : 42;
  const LISTY = [
    { id: 'akce', seznam: 'seznam-akci', znacky: '.mesic', radek: ['filtr-druhu'], dalsi: [],
      vyber: () => document.querySelector('#tab-archiv[aria-selected=true]') ? 'Archiv' : '' },
    { id: 'eshopy', seznam: 'seznam-eshopu', znacky: '.eshop-pismeno:not(:empty)', radek: ['eshop-radek-1'], vyberyZnacek: ['eznacka-obal', 'epomucka-obal'], dalsi: ['eshop-zeme', 'eshop-radek-2'],
      vyber: () => document.getElementById('eshop-pocet').textContent },
  ].map((l) => {
    const el = document.getElementById(`lista-${l.id}`), najdi = (t) => el.querySelector(t);
    return { ...l, el, elSeznam: document.getElementById(l.seznam), elKde: najdi('.lista-kde'), elVyber: najdi('.lista-vyber'), elRadek: najdi('.lista-radek'),
      elZnacky: najdi('.lista-znacky'), elPanel: najdi('.lista-filtry'), tlacitko: najdi('.lista-tlacitko'), vRadku: null, vPanelu: null, dotyk: 0 };
  });
  // Filtry se do lišty přesouvají celé, takže si drží výběr. Na původním místě drží výšku prázdný prvek.
  const presun = (udelej) => {
    const mel = document.activeElement;
    udelej();
    if (mel !== document.activeElement && mel?.isConnected) mel.focus({ preventScroll: true });
  };
  const vezmi = (idcka, cil) => idcka.map((id) => {
    const f = document.getElementById(id), misto = document.createElement('div'), st = getComputedStyle(f);
    misto.style.cssText = `width:${f.offsetWidth}px;height:${f.getBoundingClientRect().height}px;margin:${st.margin}`;
    misto.className = 'lista-misto';
    f.replaceWith(misto); cil.append(f);
    return [f, misto];
  });
  const vrat = (dvojice) => dvojice?.forEach(([f, misto]) => misto.replaceWith(f));
  const zavriPanel = (l) => {
    if (!l.vPanelu) return;
    l.el.classList.remove('otevrena'); l.tlacitko.setAttribute('aria-expanded', 'false');
    presun(() => vrat(l.vPanelu)); l.vPanelu = null;
  };
  const otevriPanel = (l) => {
    presun(() => { l.vPanelu = vezmi(l.dalsi, l.elPanel); });
    l.el.classList.add('otevrena'); l.tlacitko.setAttribute('aria-expanded', 'true');
  };
  // Značky jsou na počítači přímo v liště, na mobilu v panelu pod tlačítkem Značky.
  const doRadku = (l) => presun(() => {
    l.vRadku = vezmi(l.radek, l.elRadek);
    if (l.vyberyZnacek && !uzkyDispley.matches) l.vRadku.push(...vezmi(l.vyberyZnacek, l.elZnacky));
  });
  const zRadku = (l) => {
    zavriPanel(l);
    if (!l.vRadku) return;
    l.el.querySelectorAll('details[open]').forEach((d) => { d.open = false; });
    presun(() => vrat(l.vRadku)); l.vRadku = null;
  };
  // Kolik filtrů schovaných pod tlačítkem je právě zapnutých.
  const pocetDalsich = () => (document.querySelector('#eshop-zeme [aria-pressed=true]')?.dataset.zeme ? 1 : 0)
    + (uzkyDispley.matches ? document.querySelectorAll('#eznacka-seznam :checked, #epomucka-seznam :checked').length : 0) + (document.getElementById('eshop-hledat').value.trim() ? 1 : 0);
  const napis = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  // Řádek tlačítek, který se nevejde na šířku: na kraji ukáže šipku, dokud je kam posouvat.
  const POSUVNE = [...document.querySelectorAll('.posun-dal')].map((sipka) => [sipka.previousElementSibling, sipka]);
  const obnovSipky = () => POSUVNE.forEach(([radek, sipka]) => {
    const zbyva = radek.scrollWidth - radek.clientWidth - radek.scrollLeft > 6 && getComputedStyle(radek).overflowX === 'auto';
    sipka.hidden = !zbyva;
    radek.classList.toggle('ma-dalsi', zbyva);
    radek.classList.toggle('ma-predchozi', radek.scrollLeft > 6);
  });
  POSUVNE.forEach(([radek, sipka]) => {
    radek.addEventListener('scroll', obnovSipky, { passive: true });
    new ResizeObserver(obnovSipky).observe(radek);
    sipka.addEventListener('click', () => radek.scrollBy({ left: radek.clientWidth * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  });
  const obnovListy = () => {
    const okraj = elHlavicka.getBoundingClientRect().bottom;
    LISTY.forEach((l) => {
      const r = l.elSeznam.getBoundingClientRect();
      const je = r.top < okraj + vyskaListy() + (l.vRadku ? 30 : 8) && r.bottom > okraj + vyskaListy() + 40;
      l.el.classList.toggle('je', je);
      if (!je) { if (l.vRadku) l.elSeznam.style.minHeight = ''; zRadku(l); return; }
      let kde = '';
      for (const el of l.elSeznam.querySelectorAll(l.znacky)) { if (el.getBoundingClientRect().top > okraj + vyskaListy() + 18) break; kde = el.textContent; }
      napis(l.elKde, kde); napis(l.elVyber, l.vyber());
      if (l.tlacitko) {
        const n = pocetDalsich();
        napis(l.tlacitko.querySelector('.lista-pocet'), n ? ` (${n})` : '');
        l.tlacitko.setAttribute('aria-label', (uzkyDispley.matches ? 'Značky a další filtry' : 'Další filtry') + (n ? `, zapnuté: ${n}` : ''));
        l.tlacitko.classList.toggle('zapnute', n > 0);
        l.elPanel.dataset.pocet = l.vyber();
      }
      if (!l.vRadku) {
        doRadku(l);
        // Zapnutý filtr ať je v posuvném řádku hned vidět.
        const zapnuty = l.elRadek.querySelector('[aria-pressed=true]');
        l.elRadek.scrollLeft = zapnuty ? zapnuty.getBoundingClientRect().left - l.elRadek.getBoundingClientRect().left - 60 : 0;
      }
    });
    obnovSipky();
  };
  uzkyDispley.addEventListener('change', () => { LISTY.forEach(zRadku); obnovListy(); });
  if (elHlavicka && !vlozeni) LISTY.forEach((l) => {
    if (l.tlacitko) {
      l.tlacitko.addEventListener('click', () => { if (l.vPanelu) zavriPanel(l); else otevriPanel(l); });
      document.addEventListener('click', (e) => { if (l.vPanelu && !e.composedPath().includes(l.el)) zavriPanel(l); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && l.vPanelu) { zavriPanel(l); l.tlacitko.focus(); } });
    }
    // Když se filtry do řádku nevejdou, posune je i kolečko myši.
    l.elRadek.addEventListener('wheel', (e) => {
      const pred = l.elRadek.scrollLeft;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) l.elRadek.scrollLeft += e.deltaY;
      if (l.elRadek.scrollLeft !== pred) e.preventDefault();
    }, { passive: false });
    ['click', 'input', 'change'].forEach((u) => l.el.addEventListener(u, () => { l.dotyk = Date.now(); }, true));
    // Po změně filtru v liště začne nový výsledek hned pod ní.
    new MutationObserver(() => {
      // Krátký nebo prázdný výsledek dostane výšku okna, aby lišta s filtry neodjela.
      l.elSeznam.style.minHeight = l.vRadku ? '100vh' : '';
      if (l.vRadku && Date.now() - l.dotyk < 800) scrollBy({ top: l.elSeznam.getBoundingClientRect().top - elHlavicka.getBoundingClientRect().bottom - vyskaListy() + 1, behavior: 'instant' });
      obnovListy();
    }).observe(l.elSeznam, { childList: true });
  });
  if (elHlavicka && !vlozeni) {
    new ResizeObserver(() => { prilepHlavicku(); obnovListy(); }).observe(elHlavicka);
    let ceka = false;
    addEventListener('scroll', () => { if (!ceka) { ceka = true; requestAnimationFrame(() => { ceka = false; obnovListy(); }); } }, { passive: true });
    new ResizeObserver(obnovListy).observe(document.querySelector('main'));
  }

  /* ---------- menu podtrhává sekci, kterou právě procházíte ---------- */
  if (elHlavicka && !vlozeni) {
    const odkazy = [...elHlavicka.querySelectorAll('.menu a[href^="#"]')].map((a) => [a, document.querySelector(a.hash)]);
    const oznacSekci = () => {
      const okraj = elHlavicka.getBoundingClientRect().bottom, hranice = okraj + Math.min((innerHeight - okraj) * 0.3, 200);
      const dole = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      let ted = 0;
      odkazy.forEach(([, sekce], i) => { if (dole || sekce.getBoundingClientRect().top <= hranice) ted = i; });
      odkazy.forEach(([a], i) => { if (i !== ted) a.removeAttribute('aria-current'); else if (!a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'location'); });
    };
    let ceka = false;
    const naplanuj = () => { if (!ceka) { ceka = true; requestAnimationFrame(() => { ceka = false; oznacSekci(); }); } };
    addEventListener('scroll', naplanuj, { passive: true });
    new ResizeObserver(naplanuj).observe(document.querySelector('main'));
  }

  /* ---------- mapa ---------- */
  const CESKO = L.latLngBounds([48.55, 12.09], [51.06, 18.86]);
  const CESKO_SLOVENSKO = L.latLngBounds([47.73, 12.09], [51.06, 22.57]);
  let POHLED = CESKO;
  const mapa = L.map('mapa-platno', { zoomSnap: 0.25, minZoom: 5, maxZoom: 18, maxBounds: CESKO_SLOVENSKO.pad(0.4), scrollWheelZoom: !vlozeni });
  const elMapa = document.getElementById('mapa-platno');
  mapa.setView([49.8, 15.47], 7);
  const uvodniPohled = () => { mapa.invalidateSize(); mapa.fitBounds(POHLED, { padding: [8, 8], animate: false }); };
  if (elMapa.clientWidth && elMapa.clientHeight) uvodniPohled();
  else {
    const hlidac = new ResizeObserver(() => {
      if (elMapa.clientWidth && elMapa.clientHeight) { hlidac.disconnect(); if (!vybrany) uvodniPohled(); else mapa.invalidateSize(); }
    });
    hlidac.observe(elMapa);
  }
  mapa.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  if (vlozeni) mapa.on('click focus', () => mapa.scrollWheelZoom.enable());

  /* ---------- tlačítko Celá mapa (návrat na úvodní pohled) ---------- */
  const CelaMapa = L.Control.extend({
    options: { position: 'topleft' },
    onAdd() {
      const obal = L.DomUtil.create('div', 'leaflet-bar cela-mapa');
      const tl = L.DomUtil.create('a', '', obal);
      tl.href = '#'; tl.role = 'button'; tl.title = 'Zobrazit celou mapu'; tl.setAttribute('aria-label', 'Zobrazit celou mapu');
      tl.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
      L.DomEvent.disableClickPropagation(obal);
      L.DomEvent.on(tl, 'click', (e) => {
        L.DomEvent.preventDefault(e);
        mapa.flyToBounds(POHLED, { padding: [8, 8], duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.6 });
      });
      return obal;
    }
  });
  mapa.addControl(new CelaMapa());

  /* ---------- tlačítko Kde jsem (poloha se nikam neukládá ani neodesílá) ---------- */
  if ('geolocation' in navigator) {
    let mojeMisto = null;
    const KdeJsem = L.Control.extend({
      options: { position: 'topleft' },
      onAdd() {
        const obal = L.DomUtil.create('div', 'leaflet-bar kde-jsem');
        const tl = L.DomUtil.create('a', '', obal);
        tl.href = '#'; tl.role = 'button'; tl.title = 'Kde jsem'; tl.setAttribute('aria-label', 'Ukázat moji polohu na mapě');
        tl.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke="currentColor" stroke-width="2"/></svg>';
        L.DomEvent.disableClickPropagation(obal);
        L.DomEvent.on(tl, 'click', (e) => {
          L.DomEvent.preventDefault(e);
          obal.classList.add('hleda');
          navigator.geolocation.getCurrentPosition((poz) => {
            obal.classList.remove('hleda');
            const ll = [poz.coords.latitude, poz.coords.longitude];
            if (!CESKO_SLOVENSKO.pad(0.4).contains(ll)) { alert('Vaše poloha je mimo mapu Česka a Slovenska.'); return; }
            if (mojeMisto) mojeMisto.remove();
            mojeMisto = L.layerGroup([
              L.circle(ll, { radius: Math.min(poz.coords.accuracy, 2000), color: '#2a6fdb', weight: 1, fillOpacity: 0.12, interactive: false }),
              L.circleMarker(ll, { radius: 7, color: '#fff', weight: 2, fillColor: '#2a6fdb', fillOpacity: 1 }).bindTooltip('Tady jsem')
            ]).addTo(mapa);
            vybrany = null; history.replaceState(null, '', location.pathname + location.search);
            mapa.flyTo(ll, Math.max(mapa.getZoom(), 11), { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.8 });
            vykresli();
          }, () => { obal.classList.remove('hleda'); alert('Polohu se nepodařilo zjistit. Zkontrolujte, jestli má prohlížeč povolený přístup k poloze.'); },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
        });
        return obal;
      }
    });
    if (!vlozeni) mapa.addControl(new KdeJsem());
  }

  let chybDlazdic = 0;
  const podklad = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">přispěvatelé OpenStreetMap</a>'
  }).addTo(mapa);
  podklad.on('tileerror', () => { if (++chybDlazdic === 4 && kraje) kraje.setStyle({ fillOpacity: 1 }); });

  let kraje = null;
  fetch('data/kraje.geojson').then((r) => r.json()).then((g) => {
    kraje = L.geoJSON(g, {
      interactive: false,
      style: { color: '#1d1d1b', weight: 1, opacity: 0.35, fillColor: '#fbfbfa', fillOpacity: chybDlazdic >= 4 ? 1 : 0 }
    }).addTo(mapa);
    kraje.bringToBack();
  }).catch(() => {});

  const vrstva = L.layerGroup().addTo(mapa);

  mapa.on('contextmenu', (e) => {
    const t = `${e.latlng.lat.toFixed(5)};${e.latlng.lng.toFixed(5)}`;
    const div = document.createElement('div');
    div.className = 'souradnice';
    div.innerHTML = `<div>Souřadnice tohoto místa:</div><code>${t}</code><br><button class="tlacitko" type="button">Zkopírovat</button>`;
    div.querySelector('button').addEventListener('click', (ev) => {
      navigator.clipboard?.writeText(t).then(() => { ev.target.textContent = 'Zkopírováno'; }, () => { ev.target.textContent = 'Označte a zkopírujte ručně'; });
    });
    L.popup().setLatLng(e.latlng).setContent(div).openOn(mapa);
  });

  /* ---------- otevírací doba ----------
     Zápis v tabulce: "po-pá 9-19 / so 10-13 / so1 10-13" (so1 = první sobota v měsíci),
     víc úseků za den čárkou "út 9-12, 13-17", mimořádné dny datem "2026-12-12 9-13",
     rozsah "2026-12-23..2027-01-11 zavřeno". Cokoli jiného se ukáže jen jako text. */
  const DNY_ZK = ['po', 'út', 'st', 'čt', 'pá', 'so', 'ne'];
  const DNY_CELE = ['Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota', 'Neděle'];
  const dnyNorm = (s) => bezDiakritiky(s).slice(0, 2);
  const DNY_N = DNY_ZK.map(dnyNorm);
  const minuty = (s) => { const m = s.trim().match(/^(\d{1,2})(?:[:.](\d{2}))?$/); return m && +m[1] <= 24 ? +m[1] * 60 + (+m[2] || 0) : null; };
  function useky(s) {
    s = s.trim().toLowerCase();
    if (/^zav/.test(s)) return [];
    const out = [];
    for (const u of s.split(',')) {
      const m = u.trim().match(/^(\S+)\s*[-–]\s*(\S+)$/);
      const a = m && minuty(m[1]), b = m && minuty(m[2]);
      if (a == null || b == null || b <= a) return null;
      out.push([a, b]);
    }
    return out;
  }
  const DATUM_RE = /^(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\.\s*\d{1,2}\.\s*\d{4})/;
  function parsujDobu(text) {
    if (!text || !text.trim()) return null;
    const doba = { tyden: {}, prvniSo: null, vyjimky: [], text: text.trim() };
    for (const cast of text.split(/\s\/\s|\n/)) {
      let c = cast.trim(); if (!c) continue;
      const d1 = c.match(DATUM_RE);
      if (d1) {
        const od = datum(d1[1]); c = c.slice(d1[0].length).trim();
        let doD = od;
        const d2 = c.match(/^(?:\.\.|[-–])\s*/) && c.replace(/^(?:\.\.|[-–])\s*/, '').match(DATUM_RE);
        if (d2) { doD = datum(d2[1]); c = c.replace(/^(?:\.\.|[-–])\s*/, '').slice(d2[0].length).trim(); }
        const u = useky(c);
        if (!od || !doD || !u) return { text: doba.text };
        doba.vyjimky.push({ od, do: doD, useky: u });
        continue;
      }
      const m = c.match(/^([a-zá-ž]{2})(1?)(?:\s*[-–]\s*([a-zá-ž]{2}))?\s+(.+)$/i);
      const i1 = m ? DNY_N.indexOf(dnyNorm(m[1])) : -1;
      const i2 = m && m[3] ? DNY_N.indexOf(dnyNorm(m[3])) : i1;
      const u = m && useky(m[4]);
      if (i1 < 0 || i2 < i1 || !u) return { text: doba.text };
      if (m[2]) { if (i1 !== 5) return { text: doba.text }; doba.prvniSo = u; continue; }
      for (let i = i1; i <= i2; i++) doba.tyden[i] = u;
    }
    return doba;
  }
  /* Teď v Praze, ať je návštěvník kdekoli. */
  function prahaTed() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { den: new Date(+p.year, +p.month - 1, +p.day), min: +p.hour * 60 + +p.minute };
  }
  function usekyDne(doba, den) {
    const v = doba.vyjimky.find((x) => den >= x.od && den <= x.do);
    if (v) return v.useky;
    const dt = (den.getDay() + 6) % 7;
    if (dt === 5 && doba.prvniSo && den.getDate() <= 7) return doba.prvniSo;
    return doba.tyden[dt] || [];
  }
  const fCas = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const fUseky = (u) => u.length ? u.map(([a, b]) => `${fCas(a)}–${fCas(b)}`).join(', ') : 'zavřeno';
  function stavOtevreni(doba) {
    if (!doba || !doba.tyden) return null;
    const { den, min } = prahaTed();
    const dnes = usekyDne(doba, den);
    const ted = dnes.find(([a, b]) => min >= a && min < b);
    if (ted) return { otevreno: true, text: `Otevřeno do ${fCas(ted[1])}` };
    const pozdeji = dnes.find(([a]) => a > min);
    if (pozdeji) return { otevreno: false, text: `Zavřeno, otevře v ${fCas(pozdeji[0])}` };
    for (let i = 1; i <= 45; i++) {
      const d = new Date(den); d.setDate(d.getDate() + i);
      const u = usekyDne(doba, d);
      if (u.length) {
        const kdy = i === 1 ? 'zítra' : i < 7 ? ['v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu', 'v neděli'][(d.getDay() + 6) % 7] : `${d.getDate()}. ${d.getMonth() + 1}.`;
        return { otevreno: false, text: `Zavřeno, otevře ${kdy} v ${fCas(u[0][0])}` };
      }
    }
    return { otevreno: false, text: 'Zavřeno' };
  }
  const stitekOtevreni = (s) => s ? `<span class="oteviraci-stav ${s.otevreno ? 'je-otevreno' : 'je-zavreno'}">${esc(s.text)}</span>` : '';
  function tabulkaDoby(doba) {
    if (!doba) return '';
    if (!doba.tyden) return `<p class="mezinadpis">Otevírací doba</p><p class="doba-text">${esc(doba.text)}</p>`;
    const { den } = prahaTed();
    const dnesI = (den.getDay() + 6) % 7;
    const maTyden = Object.keys(doba.tyden).length || doba.prvniSo;
    const radky = maTyden ? DNY_CELE.map((n, i) => {
      let t = fUseky(doba.tyden[i] || []);
      if (i === 5 && doba.prvniSo) t = (doba.tyden[5] ? t + '; ' : '') + 'první sobota v měsíci ' + fUseky(doba.prvniSo);
      return `<tr${i === dnesI ? ' class="dnes"' : ''}><th>${n}</th><td>${t}</td></tr>`;
    }).join('') : '';
    const brzy = doba.vyjimky.filter((v) => v.do >= den).sort((a, b) => a.od - b.od).slice(0, 6);
    const vyj = brzy.length ? `<p class="mezinadpis">${maTyden ? 'Mimořádně' : 'Otevřeno jen v tyto dny'}</p><ul class="doba-vyjimky">${brzy.map((v) =>
      `<li>${v.od - v.do ? `${fDatum(v.od)} až ${fDatum(v.do)}` : fDatum(v.od)}: ${fUseky(v.useky)}</li>`).join('')}</ul>` : '';
    return `<p class="mezinadpis">Otevírací doba</p>${radky ? `<table class="doba">${radky}</table>` : ''}${vyj}`;
  }

  /* ---------- plemena ovcí (data/plemena.csv) ---------- */
  const PLEMENA = {};
  const fotoPlemene = (jmeno) => { const p = PLEMENA[jmeno]; const u = p && bezpecnyOdkaz(p.foto);
    return u ? `<img class="vyber-foto" src="${esc(u)}" alt="" loading="lazy">` : '<i class="vyber-foto"></i>'; };
  const SCHOK_NAZVY = { 'Jákobova ovce': 'jacob', 'Romney Marsh': 'romney' };
  function kartaPlemene(jmeno) {
    const p = PLEMENA[jmeno] || {};
    const foto = bezpecnyOdkaz(p.foto), zdroj = bezpecnyOdkaz(p.foto_zdroj), odkaz = bezpecnyOdkaz(p.odkaz);
    const vybrane = VYBERY[1].vybrane.has(jmeno);
    return `<div class="plemeno${vybrane ? ' plemeno-vybrane' : ''}">
      ${foto ? `<img src="${esc(foto)}" alt="${esc(jmeno)}" loading="lazy">` : ''}
      <div><strong>${esc(jmeno)}</strong>${p.popis ? `<p>${esc(p.popis)}</p>` : ''}
      <small>${odkaz ? (/schok\.cz/.test(odkaz)
        /* SCHOK otevře detail plemene jen po kliknutí na svém webu, odkaz zvenku skončí na seznamu. Proto vedeme na seznam a radíme, co vybrat. */
        ? `<a href="https://schok.cz/ovce/plemena/" target="_blank" rel="noopener" title="Na stránce SCHOK klikněte na plemeno ${esc(jmeno)}">Plemena na SCHOK</a> (v seznamu vyberte ${esc(SCHOK_NAZVY[jmeno] || jmeno.toLowerCase())})`
        : `<a href="${esc(odkaz)}" target="_blank" rel="noopener">O plemeni</a>`) : ''}${foto ? `${odkaz ? ' · ' : ''}Foto: ${zdroj ? `<a href="${esc(zdroj)}" target="_blank" rel="noopener">${esc(p.foto_autor || 'Wikimedia Commons')}</a>` : esc(p.foto_autor || '')}${p.foto_licence ? ', ' + esc(p.foto_licence) : ''}` : ''}</small></div></div>`;
  }

  /* ---------- načtení dat ---------- */
  const nacti = (soubor) => fetch(soubor, { cache: 'no-cache' }).then((r) => r.ok ? r.text() : '').then(nactiCSV).catch(() => []);

  Promise.all([nacti('data/mista.csv'), nacti('data/akce.csv'), nacti('data/ravelry.csv'), nacti('data/plemena.csv'), nacti('data/eshopy.csv'), nacti('data/berani.csv'), nacti('data/aktuality.csv')]).then(([mista, akce, ravelry, plemena, eshopy, berani, aktuality]) => {
    ESHOPY = eshopy.filter((e) => e.nazev && bezpecnyOdkaz(e.web));
    plemena.forEach((p) => { if (p.plemeno) PLEMENA[p.plemeno.trim()] = p; });
    mista.forEach((m) => {
      const kat = (m.kategorie || '').split(/[,|/]/).map((x) => x.trim().toLowerCase()).filter((x) => KATEGORIE[x]);
      if (!kat.length) return;
      zaznamy.push({
        typ: 'misto', id: 'm-' + (m.id || zaznamy.length), kategorie: kat, nazev: m.nazev, obec: m.obec, adresa: m.adresa,
        lat: cislo(m.lat), lon: cislo(m.lon), popis: m.popis,
        plemena: (m.plemena || '').split(',').map((x) => x.trim()).filter(Boolean),
        znacky: (m.znacky || '').split(',').map((x) => x.trim()).filter(Boolean),
        znackyPomucek: (ESHOPY.find((e) => e.misto_id && e.misto_id.trim() === (m.id || '').trim())?.znacky_pomucek || '').split(',').map((x) => x.trim()).filter(Boolean),
        doba: parsujDobu(m.oteviraci_doba),
        web: m.web, zdroj: m.zdroj, overeno: datum(m.overeno)
      });
    });
    akce.forEach((a, i) => {
      const od = datum(a.datum_od); if (!od) return;
      const d = datum(a.datum_do) || od;
      zaznamy.push({
        typ: 'akce', id: 'a-' + (a.id || i), kategorie: ['akce'], nazev: a.nazev, obec: a.obec, misto: a.misto, cas: a.cas,
        od, do: d, lat: cislo(a.lat), lon: cislo(a.lon), popis: a.popis, odkaz: a.odkaz, dalsi: a.dalsi_zdroj, overeno: datum(a.overeno), druh: (a.typ || '').trim(), pridano: datum(a.pridano)
      });
    });
    ravelry.forEach((r, i) => {
      const n = parseInt(r.pocet, 10); if (!n) return;
      const d = datum(r.aktualizovano); if (d && (!ravelryDatum || d > ravelryDatum)) ravelryDatum = d;
      zaznamy.push({ typ: 'ravelry', id: 'r-' + i, kategorie: ['ravelry'], nazev: r.obec, obec: r.obec, lat: cislo(r.lat), lon: cislo(r.lon), pocet: n, overeno: d });
    });
    /* Obchod na mapě, který má i e-shop: doplníme značky přízí a pomůcek z e-shopů, aby se ukazovaly všechny. */
    ESHOPY.forEach((e) => {
      const z = e.misto_id && zaznamy.find((x) => x.id === 'm-' + e.misto_id); if (!z) return;
      const pridej = (cil, co) => String(co || '').split(',').map((x) => x.trim()).filter(Boolean).forEach((x) => { if (!cil.some((y) => y.toLowerCase() === x.toLowerCase())) cil.push(x); });
      pridej(z.znacky, e.znacky);
      z.znackyPomucek = z.znackyPomucek || []; pridej(z.znackyPomucek, e.znacky_pomucek);
    });
    zaznamy.forEach((z) => { if (z.znacky) z.znacky.sort((a, b) => a.localeCompare(b, 'cs')); if (z.znackyPomucek) z.znackyPomucek.sort((a, b) => a.localeCompare(b, 'cs')); });
    berani.forEach((r, i) => {
      const n = parseInt(r.chovu, 10); if (!n) return;
      const d = datum(r.aktualizovano); if (d && (!beraniDatum || d > beraniDatum)) beraniDatum = d;
      const pl = (r.plemena || '').split(',').map((x) => x.trim().match(/^(.*\S)\s+(\d+)$/)).filter(Boolean).map((m) => ({ plemeno: m[1], n: +m[2] }));
      zaznamy.push({ typ: 'berani', id: 'b-' + i, kategorie: ['berani'], nazev: r.obec, obec: r.obec, lat: cislo(r.lat), lon: cislo(r.lon), pocet: n, chovyPlemen: pl, plemena: pl.map((p) => p.plemeno), overeno: d });
    });
    pripravFiltry();
    if (zaznamy.some((z) => z.lat != null && !CESKO.contains([z.lat, z.lon]) && CESKO_SLOVENSKO.contains([z.lat, z.lon]))) { POHLED = CESKO_SLOVENSKO; if (!vybrany && elMapa.clientWidth) uvodniPohled(); }
    vykresli();
    vykresliAkce();
    E_VYBERY.forEach((v) => v.napln());
    vykresliEshopy();
    stavDat();
    vykresliAktuality(aktuality);
    otevriZHashe();
  });

  /* ---------- filtry ---------- */
  const elFiltry = document.getElementById('filtry');
  /* Zaškrtávací výběr (značky příze, plemena ovcí): vybere záznamy, které mají aspoň jednu zaškrtnutou položku. */
  function zaskrtavaciVyber(jmeno, pole, kategorie, vseText, popisky, nahled) {
    const v = { pole, kategorie, vybrane: new Set(),
      obal: document.getElementById(jmeno + '-obal'), seznam: document.getElementById(jmeno + '-seznam'),
      souhrn: document.getElementById(jmeno + '-souhrn'), hledat: document.getElementById(jmeno + '-hledat') };
    v.obnovSouhrn = () => {
      const x = [...v.vybrane];
      v.souhrn.textContent = !x.length ? vseText : x.length <= 2 ? x.join(', ') : `${x.length} vybrané: ${x.slice(0, 2).join(', ')}…`;
      v.souhrn.classList.toggle('aktivni', x.length > 0);
    };
    v.napln = () => {
      const pocty = {};
      /* Seznam obsahuje všechny položky, počty jen ze zapnutých vrstev. */
      zaznamy.forEach((z) => (z[pole] || []).forEach((x) => { if (!(x in pocty)) pocty[x] = 0; if (z.kategorie.some((k) => zapnute.has(k))) pocty[x]++; }));
      const vse = Object.keys(pocty).filter((x) => pocty[x] || v.vybrane.has(x)).sort((a, b) => a.localeCompare(b, 'cs', { sensitivity: 'base' }));
      v.seznam.innerHTML = vse.map((x) => { const pop = popisky && popisky[x];
        return `<label class="vyber-polozka" data-hledat="${esc(bezDiakritiky(x + ' ' + (pop || '')))}"><input type="checkbox" value="${esc(x)}"${v.vybrane.has(x) ? ' checked' : ''}>${nahled ? nahled(x) : ''}
        <span>${esc(x)}${pop ? ` <small>${esc(pop)}…</small>` : ''}</span><span class="pocet">${pocty[x]}</span></label>`; }).join('');
      v.obnovSouhrn();
    };
    v.zrus = () => { v.vybrane.clear(); v.seznam.querySelectorAll('input').forEach((c) => { c.checked = false; }); v.obnovSouhrn(); };
    v.propousti = (z) => !v.vybrane.size || (z[pole] || []).some((x) => v.vybrane.has(x));
    v.seznam.addEventListener('change', (e) => {
      const c = e.target; if (!c.matches('input[type=checkbox]')) return;
      if (c.checked) v.vybrane.add(c.value); else v.vybrane.delete(c.value);
      v.obnovSouhrn(); vybrany = null; vykresli();
    });
    v.hledat.addEventListener('input', () => {
      const q = bezDiakritiky(v.hledat.value.trim());
      v.seznam.querySelectorAll('.vyber-polozka').forEach((l) => { l.hidden = q && !l.dataset.hledat.includes(q); });
    });
    document.getElementById(jmeno + '-zrusit').addEventListener('click', () => { v.zrus(); vybrany = null; vykresli(); });
    return v;
  }
  /* Nejznámější řady u značek, aby šly najít i podle názvu řady (např. Rios). */
  const RADY = { 'Malabrigo': 'Rios, Mechita, Arroyo, Sock', 'DROPS': 'Alpaca, Air, Nepal', 'Sandnes Garn': 'Tynn Silk Mohair, Peer Gynt, Sunday', 'Isager': 'Alpaca, Highland Wool', 'Schoppel Wolle': 'Zauberball' };
  const VYBERY = [zaskrtavaciVyber('znacka', 'znacky', 'obchod', 'Všechny značky příze', RADY), zaskrtavaciVyber('plemeno', 'plemena', ['chov', 'berani'], 'Všechna plemena ovcí', null, fotoPlemene), zaskrtavaciVyber('pomucka', 'znackyPomucek', 'obchod', 'Všechny značky pomůcek')];

  function naMape(z) {
    if (z.lat == null || z.lon == null) return false;
    if (z.typ === 'akce' && z.do < dnes) return false;
    return true;
  }

  let predBerany = null, predRavelry = null;
  function pripravFiltry() {
    const vse = vseZakladni();
    elFiltry.innerHTML = `<button type="button" class="chip chip-vse" data-k="vse" aria-pressed="${vse}"><span>Vše</span></button>` + PORADI.map((k) => {
      const n = zaznamy.filter((z) => z.kategorie.includes(k) && naMape(z)).length;
      return `${k === PORADI.find((x) => NAVIC.has(x)) ? '<span class="filtry-zlom"></span>' : ''}<button type="button" class="chip" data-k="${k}" aria-pressed="${NAVIC.has(k) ? zapnute.has(k) : !vse && zapnute.has(k)}"${NAVIC.has(k) ? ' title="Vrstva navíc, zapíná se zvlášť"' : ''}>${ikona(k)}<span>${KATEGORIE[k].nazev}</span><span class="pocet">${n}</span></button>`;
    }).join('');
    elFiltry.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.k;
      const vseZapnuto = vseZakladni();
      if (k === 'vse') { predBerany = null; predRavelry = null; zapnute.delete('ravelry'); ZAKLADNI.forEach((x) => zapnute.add(x)); VYBERY.forEach((v) => v.zrus()); }
      else if (k === 'ravelry') {
        /* Zapnutí Ravelry vypne všechny ostatní vrstvy, vypnutí vrátí předchozí výběr. */
        if (zapnute.has(k)) { zapnute.delete(k); if (predRavelry) { predRavelry.forEach((x) => zapnute.add(x)); predRavelry = null; } else ZAKLADNI.forEach((x) => zapnute.add(x)); }
        else { predRavelry = [...zapnute]; zapnute.clear(); zapnute.add(k); predBerany = null; }
      }
      else if (NAVIC.has(k)) {
        /* Zapnutí beranů nechá z ostatních vrstev jen chovatele ovcí, vypnutí vrátí předchozí výběr. */
        if (zapnute.has(k)) { zapnute.delete(k); if (predBerany) { ZAKLADNI.forEach((x) => zapnute.delete(x)); predBerany.forEach((x) => zapnute.add(x)); predBerany = null; } }
        else { predBerany = ZAKLADNI.filter((x) => zapnute.has(x)); ZAKLADNI.forEach((x) => zapnute.delete(x)); zapnute.delete('ravelry'); predRavelry = null; zapnute.add('chov'); zapnute.add(k); }
      }
      else if (zapnute.has('ravelry') && !ZAKLADNI.some((x) => zapnute.has(x))) { zapnute.delete('ravelry'); predRavelry = null; zapnute.add(k); }
      else if (vseZapnuto) { ZAKLADNI.forEach((x) => zapnute.delete(x)); zapnute.add(k); }
      else if (zapnute.has(k)) { zapnute.delete(k); if (!ZAKLADNI.some((x) => zapnute.has(x))) ZAKLADNI.forEach((x) => zapnute.add(x)); }
      else zapnute.add(k);
      zmer(k === 'vse' ? 'vrstva: Vše' : `vrstva: ${KATEGORIE[k].nazev} – ${zapnute.has(k) ? 'zapnuto' : 'vypnuto'}`);
      pripravFiltry();
      vykresli();
    }));
    VYBERY.forEach((v) => v.napln());
  }
  /* ---------- na mobilu jsou hledání a výběry sbalené pod jedním tlačítkem ---------- */
  const elPrepinac = document.getElementById('filtry-prepinac');
  const elOvladani = elPrepinac.closest('.ovladani');
  elPrepinac.addEventListener('click', () => {
    const otevrit = !elOvladani.classList.contains('filtry-otevrene');
    elOvladani.classList.toggle('filtry-otevrene', otevrit);
    elPrepinac.setAttribute('aria-expanded', otevrit);
    if (otevrit) document.getElementById('hledat').focus({ preventScroll: true });
  });
  function oznacFiltry() {
    const n = (hledany ? 1 : 0) + VYBERY.reduce((s, v) => s + (v.vybrane.size ? 1 : 0), 0);
    elPrepinac.textContent = n ? `Hledat a filtrovat (${n})` : 'Hledat a filtrovat';
  }
  document.getElementById('hledat').addEventListener('input', (e) => { hledany = bezDiakritiky(e.target.value.trim()); vykresli(); });

  function viditelne() {
    return zaznamy.filter((z) => {
      if (!naMape(z)) return false;
      if (!z.kategorie.some((k) => zapnute.has(k))) return false;
      if (!VYBERY.every((v) => v.propousti(z))) return false;
      if (hledany && !bezDiakritiky([z.nazev, z.obec, z.misto, z.popis, (z.plemena || []).join(' '), (z.znacky || []).join(' ')].join(' ')).includes(hledany)) return false;
      return true;
    });
  }

  /* ---------- vykreslení mapy ---------- */
  const znacky = new Map();
  function vykresli() {
    VYBERY.forEach((v) => {
      v.obal.hidden = ![].concat(v.kategorie).some((k) => zapnute.has(k)) || !v.seznam.children.length;
      if (v.obal.hidden && v.vybrane.size) v.zrus();
    });
    vrstva.clearLayers(); znacky.clear();
    const vid = viditelne();
    /* Víc akcí na stejném místě: nahoře je špendlík nejbližšího termínu. */
    const naMiste = new Map();
    vid.filter((z) => z.typ === 'akce').sort((a, b) => b.od - a.od).forEach((z) => {
      const kl = z.lat + ',' + z.lon; const n = naMiste.get(kl) || 0; naMiste.set(kl, n + 1); z.poradiNaMiste = n;
    });
    vid.forEach((z) => {
      const k = z.kategorie[0];
      const html = `${ikona(k)}${z.typ === 'ravelry' ? `<span class="cislo">${z.pocet}</span>` : ''}`;
      const beran = z.typ === 'berani';
      const m = L.marker([z.lat, z.lon], {
        title: z.nazev, alt: z.nazev, riseOnHover: true, zIndexOffset: beran ? -1000 : z.typ === 'akce' ? z.poradiNaMiste : 0,
        icon: L.divIcon({ className: 'spendlik' + (beran ? ' spendlik-maly' : '') + (vybrany === z ? ' vybrany' : ''), html, iconSize: beran ? [24, 24] : [32, 32], iconAnchor: beran ? [12, 12] : [16, 16] })
      }).on('click', () => vyber(z, false));
      m.addTo(vrstva); znacky.set(z, m);
    });
    oznacFiltry();
    if (vybrany && !vid.includes(vybrany)) vybrany = null;
    vykresliPanel(vid);
  }

  /* ---------- panel s detailem ---------- */
  setInterval(() => { if (!document.querySelector('details[open]')) vykresliPanel(); }, 300000);
  const elPanel = document.getElementById('panel');
  // Na telefonu je seznam zkrácený, aby se v něm nemuselo posouvat zvlášť.
  const telefon = matchMedia('(max-width:900px)').matches && !vlozeni;
  const LIMIT_SEZNAMU = telefon ? 4 : 15, REZERVA_SEZNAMU = telefon ? 2 : 5;
  let rozbalenySeznam = false, posledniVyber = '';
  // Z dálky jsou značky menší, aby se v hustých místech méně překrývaly.
  const velikostZnacek = () => mapa.getContainer().classList.toggle('mapa-zdalky', mapa.getZoom() < 9);
  mapa.on('zoomend', velikostZnacek);
  velikostZnacek();
  mapa.on('moveend', () => { if (!vybrany && !vlozeni) vykresliPanel(); });
  /* V seznamu je napřed Česko a Slovensko, místa v zahraničí mají zemi v závorce za obcí. */
  const jeZahranicni = (z) => /^Vídeň|\((Rakousko|Maďarsko|Chorvatsko|Německo|Polsko|Slovinsko)\)/.test(z.obec || '');
  function vykresliPanel(vid) {
    vid = vid || viditelne();
    const klic = vid.map((z) => z.id).join('|');
    if (klic !== posledniVyber) { rozbalenySeznam = false; posledniVyber = klic; }
    if (vybrany) { elPanel.innerHTML = detail(vybrany); navazPanel(); return; }
    if (vlozeni) { elPanel.innerHTML = ''; return; }
    let vyrez = vid;
    try { if (mapa.getSize().x < 50 || mapa.getSize().y < 50) throw 0; const b = mapa.getBounds().pad(0.02); vyrez = vid.filter((z) => z.lat == null || b.contains([z.lat, z.lon])); } catch (e) { /* mapa ještě není připravená */ }
    const jenAkce = vyrez.every((z) => z.typ === 'akce'), podleNazvu = (z) => String(z.nazev).replace(/^[^\p{L}]+(?=\p{L}{3})/u, '');
    const serazene = [...vyrez].sort((a, b) => jeZahranicni(a) !== jeZahranicni(b) ? jeZahranicni(a) - jeZahranicni(b) : jenAkce ? a.od - b.od : a.typ === 'ravelry' && b.typ === 'ravelry' ? b.pocet - a.pocet : a.typ === 'berani' && b.typ !== 'berani' ? 1 : b.typ === 'berani' && a.typ !== 'berani' ? -1 : podleNazvu(a).localeCompare(podleNazvu(b), 'cs'));
    const prazdneVrstvy = PORADI.filter((k) => zapnute.has(k) && !zaznamy.some((z) => z.kategorie.includes(k) && naMape(z)));
    elPanel.innerHTML = `
      <p class="panel-hlava">${!vid.length ? 'Tomuto výběru zatím nic neodpovídá.' : vyrez.length === vid.length ? `Na mapě: ${vid.length} ${vid.length === 1 ? 'záznam' : vid.length < 5 ? 'záznamy' : 'záznamů'}. Klikněte na špendlík nebo na název.` : vyrez.length ? `V tomto výřezu mapy: ${vyrez.length} z ${vid.length}. Seznam se mění podle toho, kam se na mapě díváte.` : `V tomto výřezu mapy nic není. Oddalte nebo posuňte mapu (celkem ${vid.length}).`}</p>
      <ul class="seznam${rozbalenySeznam ? ' rozbaleny' : ''}">${(rozbalenySeznam || serazene.length <= LIMIT_SEZNAMU + REZERVA_SEZNAMU ? serazene : serazene.slice(0, LIMIT_SEZNAMU)).map((z) => `<li><button type="button" data-id="${esc(z.id)}">${ikona(z.kategorie[0])}<span>${esc(z.nazev)}<small>${esc(z.typ === 'akce' ? fRozsah(z) + ' · ' + (z.obec || '') : z.typ === 'ravelry' ? z.pocet + ' ' + profily(z.pocet) + ' na Ravelry' : z.typ === 'berani' ? 'Plemenní berani: ' + chovy(z.pocet) : z.obec)}</small>${z.doba ? stitekOtevreni(stavOtevreni(z.doba)) : ''}${z.typ === 'akce' ? stitekNove(z) : ''}</span></button></li>`).join('')}</ul>
      ${!rozbalenySeznam && serazene.length > LIMIT_SEZNAMU + REZERVA_SEZNAMU ? `<button type="button" class="seznam-vic" data-vic>Zobrazit všech ${serazene.length}</button>` : ''}
      ${prazdneVrstvy.length ? `<p class="prazdne">Zatím bez záznamů: ${prazdneVrstvy.map((k) => KATEGORIE[k].nazev).join(', ')}. Přibudou po ověření.</p>` : ''}`;
    elPanel.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => vyber(zaznamy.find((z) => z.id === b.dataset.id), true)));
    const vic = elPanel.querySelector('[data-vic]');
    if (vic) vic.addEventListener('click', () => { rozbalenySeznam = true; vykresliPanel(); });
  }

  function detail(z) {
    const kat = z.kategorie.map((k) => `${ikona(k, 22)}<span>${KATEGORIE[k].jeden}</span>`).join('');
    const zpet = `<button type="button" class="zpet" data-zpet>${vlozeni ? '× Zavřít' : '← Zpět na seznam'}</button>`;
    if (z.typ === 'ravelry') {
      return `${zpet}<div class="kat">${kat}</div>
        <h3>${esc(z.obec)} · ${z.pocet} ${profily(z.pocet)} na Ravelry</h3>
        <p>Tolik profilů na Ravelry uvádí tuto obec jako svou lokalitu. Jména ani odkazy na profily neukazujeme.</p>
        <p class="overeno">Na Ravelry má Česko uvedeno asi 2 700 profilů, ale obec jen zhruba 1 500 z nich. Slovensko má asi 650 profilů, obec u zhruba 410 z nich. Na mapě jsou všechny obce, které jdou jednoznačně dohledat (v Česku asi 1 490 profilů, na Slovensku asi 400). Bez obce zůstaly jen názvy, které se opakují, třeba Nová Ves.</p>
        ${z.overeno ? `<p class="overeno">Stav k ${fDatum(z.overeno)}</p>` : ''}`;
    }
    if (z.typ === 'berani') {
      return `${zpet}<div class="kat">${kat}</div>
        <h3>${esc(z.obec)} · ${chovy(z.pocet)} s plemennými berany</h3>
        <ul class="plemena-pocty">${z.chovyPlemen.map((p) => `<li>${esc(p.plemeno)}<span>${chovy(p.n)}</span></li>`).join('')}</ul>
        <p class="mezinadpis">${z.chovyPlemen.length > 1 ? 'O plemenech' : 'O plemeni'}</p><div class="plemena">${z.chovyPlemen.map((p) => kartaPlemene(p.plemeno)).join('')}</div>
        <p>Podle registru plemeníků Svazu chovatelů ovcí a koz tu mají plemenné berany vlnařských plemen. Neznamená to, že se tam prodává vlna nebo rouno, a jména ani adresy chovů neukazujeme.</p>
        <p><a class="odkaz" href="https://schok.cz/ovce/registr-plemeniku/" target="_blank" rel="noopener">Registr plemeníků SCHOK</a></p>
        ${z.overeno ? `<p class="overeno">Stav k ${fDatum(z.overeno)}</p>` : ''}`;
    }
    if (z.typ === 'akce') {
      const probiha = z.od <= dnes && z.do >= dnes;
      return `${zpet}<div class="kat">${kat}${stitekDruhu(z)}${probiha ? `<span class="probiha">${+z.do === +z.od ? 'Dnes' : 'Probíhá'}</span>` : ''}${stitekNove(z)}</div>
        <h3>${esc(z.nazev)}</h3>
        <dl><dt>Kdy</dt><dd>${esc(fRozsah(z))}${z.cas ? ', ' + esc(z.cas) : ''}</dd>
        <dt>Kde</dt><dd>${esc([z.misto, z.obec].filter(Boolean).join(', '))}</dd></dl>
        ${z.popis ? `<p>${esc(z.popis)}</p>` : ''}
        <div class="odkazy">${bezpecnyOdkaz(z.odkaz) ? `<a href="${esc(bezpecnyOdkaz(z.odkaz))}" target="_blank" rel="noopener">Pozvánka u pořadatele</a>` : ''}
        ${bezpecnyOdkaz(z.dalsi) ? `<a href="${esc(bezpecnyOdkaz(z.dalsi))}" target="_blank" rel="noopener">Další zdroj</a>` : ''}
        ${z.do >= dnes ? menuKalendare(z) : ''}
        ${!vlozeni ? menuSdileni(z) : ''}
        ${vlozeni ? `<a href="./#${esc(z.id)}" target="_blank" rel="noopener">Celý kalendář</a>` : ''}</div>
        ${z.overeno ? `<p class="overeno">Ověřeno ${fDatum(z.overeno)}</p>` : ''}`;
    }
    return `${zpet}<div class="kat">${kat}</div>
      <h3>${esc(z.nazev)}</h3>
      ${stitekOtevreni(stavOtevreni(z.doba))}
      <p class="misto">${esc([z.adresa || z.obec].filter(Boolean).join(''))}</p>
      ${z.popis ? `<p>${esc(z.popis)}</p>` : ''}
      ${z.plemena.length ? `<p class="mezinadpis">${z.plemena.length > 1 ? 'Plemena ovcí' : 'Plemeno ovcí'}</p><div class="plemena">${z.plemena.map(kartaPlemene).join('')}</div>` : ''}
      ${z.znacky.length ? `<p class="mezinadpis">Značky přízí</p><div class="stitky">${z.znacky.map((p) => `<span class="stitek${VYBERY[0].vybrane.has(p) ? ' stitek-vybrany' : ''}">${esc(p)}</span>`).join('')}</div>` : ''}
      ${z.znackyPomucek && z.znackyPomucek.length ? `<p class="mezinadpis">Značky pomůcek</p><div class="stitky">${z.znackyPomucek.map((p) => `<span class="stitek${VYBERY[2].vybrane.has(p) ? ' stitek-vybrany' : ''}">${esc(p)}</span>`).join('')}</div>` : ''}
      ${tabulkaDoby(z.doba)}
      <div class="odkazy">${bezpecnyOdkaz(z.web) ? `<a href="${esc(bezpecnyOdkaz(z.web))}" target="_blank" rel="noopener">Web</a>` : ''}
      ${bezpecnyOdkaz(z.zdroj) && z.zdroj !== z.web ? `<a href="${esc(bezpecnyOdkaz(z.zdroj))}" target="_blank" rel="noopener">Zdroj</a>` : ''}</div>
      ${z.overeno ? `<p class="overeno">Ověřeno ${fDatum(z.overeno)}</p>` : ''}`;
  }

  function navazPanel() {
    elPanel.querySelectorAll('[data-ics]').forEach((b) => b.addEventListener('click', () => stahniIcs(vybrany)));
    elPanel.querySelector('[data-zpet]')?.addEventListener('click', () => {
      vybrany = null; vykresli();
      if (!vlozeni && location.hash.match(/^#[mar]-/)) history.replaceState(null, '', location.pathname + location.search);
    });
  }

  function vyber(z, priblizit) {
    if (!z) return;
    vybrany = z;
    zmer('bod: ' + jmenoUdalosti(z));
    vykresli();
    if (priblizit && z.lat != null) mapa.flyTo([z.lat, z.lon], Math.max(mapa.getZoom(), 10), { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.8 });
    if (!vlozeni) {
      history.replaceState(null, '', location.pathname + location.search + '#' + z.id);
      if (matchMedia('(max-width: 900px)').matches && priblizit === false) elPanel.scrollIntoView({ block: 'nearest' });
    }
  }

  /* Odkaz na sekci: až se seznamy nad ní načtou, vrátí se na její začátek, pokud mezitím člověk sám neposunul stránku. */
  let posunuto = false;
  ['wheel', 'touchmove', 'keydown'].forEach((t) => addEventListener(t, () => { posunuto = true; }, { once: true, passive: true }));
  function otevriZHashe() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (/^(aktuality|akce|eshopy|o-atlasu)$/.test(h)) { if (!posunuto) document.getElementById(h).scrollIntoView({ behavior: 'instant' }); return; }
    /* Odkaz na akci v kalendáři (#karta-a-<id>), hlavně z newsletteru. Proběhlá akce se otevře v archivu, neznámá aspoň na začátku kalendáře. */
    if (h.startsWith('karta-a-')) {
      if (posunuto) return;
      const a = zaznamy.find((x) => 'karta-' + x.id === h);
      druhFiltr = ''; archiv = !!a && a.do < dnes; vykresliAkce();
      const karta = document.getElementById(a ? h : 'akce');
      if (a) karta.classList.add('zvolena');
      karta.scrollIntoView({ behavior: 'instant' });
      return;
    }
    if (!/^[marb]-/.test(h)) return;
    const z = zaznamy.find((x) => x.id === h);
    if (!z) return;
    if (z.typ === 'akce' && z.do < dnes) { archiv = true; vykresliAkce(); document.getElementById('akce').scrollIntoView(); return; }
    z.kategorie.forEach((k) => zapnute.add(k));
    pripravFiltry();
    vyber(z, true);
  }


  /* ---------- uložení akce do kalendáře ---------- */
  const dvoj = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}${dvoj(d.getMonth() + 1)}${dvoj(d.getDate())}`;
  function casyAkce(a) {
    const m = String(a.cas || '').match(/(\d{1,2})[:.](\d{2})\s*[–—-]\s*(\d{1,2})[:.](\d{2})/);
    const m1 = String(a.cas || '').match(/(\d{1,2})[:.](\d{2})/);
    if (+a.do !== +a.od || !m1) {
      const konec = new Date(a.do); konec.setDate(konec.getDate() + 1);
      return { celodenni: true, od: ymd(a.od), do: ymd(konec) };
    }
    const z = `${ymd(a.od)}T${dvoj(m1[1])}${m1[2]}00`;
    const k = m ? `${ymd(a.od)}T${dvoj(m[3])}${m[4]}00` : `${ymd(a.od)}T${dvoj((+m1[1] + 2) % 24)}${m1[2]}00`;
    return { celodenni: false, od: z, do: k };
  }
  const icsText = (t) => String(t || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  function stahniIcs(a) {
    const c = casyAkce(a);
    const misto = [a.misto, a.obec].filter(Boolean).join(', ');
    const popis = [a.popis, a.cas ? 'Čas: ' + a.cas : '', a.odkaz ? 'Pozvánka: ' + a.odkaz : ''].filter(Boolean).join('\n');
    const radky = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Atlas vlny//CS', 'CALSCALE:GREGORIAN',
      'BEGIN:VTIMEZONE', 'TZID:Europe/Prague',
      'BEGIN:STANDARD', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'END:STANDARD',
      'BEGIN:DAYLIGHT', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'END:DAYLIGHT',
      'END:VTIMEZONE', 'BEGIN:VEVENT',
      `UID:${a.id}@atlasvlny.cz`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')}`,
      c.celodenni ? `DTSTART;VALUE=DATE:${c.od}` : `DTSTART;TZID=Europe/Prague:${c.od}`,
      c.celodenni ? `DTEND;VALUE=DATE:${c.do}` : `DTEND;TZID=Europe/Prague:${c.do}`,
      `SUMMARY:${icsText(a.nazev)}`, `LOCATION:${icsText(misto)}`, `DESCRIPTION:${icsText(popis)}`,
      bezpecnyOdkaz(a.odkaz) ? `URL:${bezpecnyOdkaz(a.odkaz)}` : '', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean);
    const blob = new Blob([radky.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const odkaz = document.createElement('a');
    odkaz.href = url; odkaz.download = (a.id || 'akce') + '.ics';
    document.body.appendChild(odkaz); odkaz.click(); odkaz.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  function googleOdkaz(a) {
    const c = casyAkce(a);
    const p = new URLSearchParams({ action: 'TEMPLATE', text: a.nazev || '', dates: `${c.od}/${c.do}`,
      location: [a.misto, a.obec].filter(Boolean).join(', '), details: [a.popis, a.odkaz].filter(Boolean).join('\n\n') });
    if (!c.celodenni) p.set('ctz', 'Europe/Prague');
    return 'https://calendar.google.com/calendar/render?' + p.toString();
  }


  function outlookOdkaz(a, domena) {
    const c = casyAkce(a);
    const iso = (t) => t.length === 8 ? `${t.slice(0, 4)}-${t.slice(4, 6)}-${t.slice(6, 8)}` : `${t.slice(0, 4)}-${t.slice(4, 6)}-${t.slice(6, 8)}T${t.slice(9, 11)}:${t.slice(11, 13)}:00`;
    const p = new URLSearchParams({ path: '/calendar/action/compose', rru: 'addevent', subject: a.nazev || '', startdt: iso(c.od), enddt: iso(c.do),
      location: [a.misto, a.obec].filter(Boolean).join(', '), body: [a.popis, a.odkaz].filter(Boolean).join('\n\n') });
    if (c.celodenni) p.set('allday', 'true');
    return `https://${domena}/calendar/0/deeplink/compose?` + p.toString();
  }
  const menuKalendare = (a) => `<details class="dokal"><summary>Uložit do kalendáře</summary><div class="dokal-menu">
      <a href="${esc(googleOdkaz(a))}" target="_blank" rel="noopener">Google Kalendář</a>
      <a href="${esc(outlookOdkaz(a, 'outlook.live.com'))}" target="_blank" rel="noopener">Outlook.com</a>
      <a href="${esc(outlookOdkaz(a, 'outlook.office.com'))}" target="_blank" rel="noopener">Outlook pracovní (Microsoft 365)</a>
      <button type="button" data-ics="${esc(a.id)}">Apple, Outlook v počítači a další (soubor .ics)</button>
    </div></details>`;

  /* ---------- sdílení akce ---------- */
  const odkazAkce = (a) => `${location.origin}${location.pathname}#${encodeURIComponent(a.id)}`;
  const textAkce = (a) => `${a.nazev} (${fRozsah(a)}, ${[a.misto, a.obec].filter(Boolean).join(', ')})`;
  const menuSdileni = (a) => `<details class="dokal sdilet"><summary data-sdilet="${esc(a.id)}">Sdílet</summary><div class="dokal-menu">
      <a href="${esc('https://wa.me/?text=' + encodeURIComponent(textAkce(a) + ' ' + odkazAkce(a)))}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="${esc('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(odkazAkce(a)))}" target="_blank" rel="noopener">Facebook</a>
      <button type="button" data-kopirovat="${esc(a.id)}">Kopírovat odkaz</button>
      ${navigator.share ? `<button type="button" data-nativni="${esc(a.id)}">Další aplikace (Instagram, Messenger…)</button>` : ''}
    </div></details>`;
  const sdilejNativne = (a) => navigator.share({ title: a.nazev, text: textAkce(a), url: odkazAkce(a) }).catch(() => {});
  document.addEventListener('click', (e) => {
    const najdi = (id) => zaznamy.find((z) => z.id === id);
    const s = e.target.closest('[data-sdilet]');
    if (s && navigator.share && matchMedia('(pointer: coarse)').matches) {
      e.preventDefault(); sdilejNativne(najdi(s.dataset.sdilet)); return;
    }
    const n = e.target.closest('[data-nativni]');
    if (n) { sdilejNativne(najdi(n.dataset.nativni)); return; }
    const k = e.target.closest('[data-kopirovat]');
    if (k) {
      const url = odkazAkce(najdi(k.dataset.kopirovat));
      const hotovo = () => { k.textContent = 'Zkopírováno ✓'; setTimeout(() => { k.textContent = 'Kopírovat odkaz'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(hotovo, () => prompt('Zkopírujte odkaz:', url));
      else prompt('Zkopírujte odkaz:', url);
    }
  });

  /* ---------- kalendář ---------- */
  const elAkce = document.getElementById('seznam-akci');
  const tabB = document.getElementById('tab-budouci'), tabA = document.getElementById('tab-archiv');
  [tabB, tabA].forEach((t) => t.addEventListener('click', () => { archiv = t === tabA; vykresliAkce(); }));

  const DRUHY = { kurz: 'Kurz', setkani: 'Setkání', vystava: 'Výstava', trh: 'Festival / trh' };
  const DRUHY_FILTR = [['', 'Vše'], ['kurz', 'Kurzy'], ['setkani', 'Setkání'], ['vystava', 'Výstavy'], ['trh', 'Festivaly a trhy']];
  const stitekDruhu = (z) => DRUHY[z.druh] ? `<span class="druh druh-${z.druh}">${DRUHY[z.druh]}</span>` : '';
  let druhFiltr = '';
  const elDruhy = document.getElementById('filtr-druhu');
  if (elDruhy) elDruhy.addEventListener('click', (e) => { const b = e.target.closest('[data-druh]'); if (!b) return; druhFiltr = b.dataset.druh; vykresliAkce(); });
  /* Štítek „Nové“: akce přidaná do kalendáře v posledních 14 dnech (sloupec pridano v akce.csv). */
  const DNY_NOVE = 14;
  const stitekNove = (a) => a.pridano && (dnes - a.pridano) / 864e5 < DNY_NOVE && a.do >= dnes ? '<span class="nove">Nové</span>' : '';
  function vykresliAkce() {
    if (elDruhy) elDruhy.innerHTML = DRUHY_FILTR.map(([k, n]) => `<button type="button" data-druh="${k}" aria-pressed="${druhFiltr === k}">${n}</button>`).join('');
    tabB.setAttribute('aria-selected', !archiv); tabA.setAttribute('aria-selected', archiv);
    const akce = zaznamy.filter((z) => z.typ === 'akce' && (!druhFiltr || z.druh === druhFiltr) && (archiv ? z.do < dnes : z.do >= dnes))
      .sort((a, b) => archiv ? b.od - a.od : a.od - b.od);
    if (!akce.length) {
      elAkce.innerHTML = `<p class="prazdne">${archiv ? 'Archiv je zatím prázdný. Akce se sem přesunou samy, jakmile proběhnou.' : (druhFiltr ? 'V tomto výběru teď nejsou žádné nadcházející akce.' : 'Teď tu nejsou žádné nadcházející akce.')}</p>`;
      return;
    }
    /* Co začalo dřív a ještě trvá, patří vždy na začátek aktuálního měsíce, dřív končící napřed. */
    const bezi = archiv ? [] : akce.filter((a) => a.od < dnes).sort((a, b) => a.do - b.do);
    const poradi = [...bezi, ...akce.filter((a) => !bezi.includes(a))];
    let mesic = '', html = '';
    poradi.forEach((a) => {
      const trva = bezi.includes(a), zacatek = trva ? dnes : a.od;
      const m = `${MESICE[zacatek.getMonth()]} ${zacatek.getFullYear()}`;
      if (m !== mesic) { html += `<h3 class="mesic">${m.charAt(0).toUpperCase() + m.slice(1)}</h3>`; mesic = m; }
      const vice = +a.do !== +a.od;
      const jinyMesic = vice && (a.od.getMonth() !== a.do.getMonth() || a.od.getFullYear() !== a.do.getFullYear());
      const dlouha = vice && (a.do - a.od) / 864e5 > 7;
      const den = trva ? `do&nbsp;${a.do.getDate()}.&nbsp;${a.do.getMonth() + 1}.` : !vice ? `${a.od.getDate()}.` : jinyMesic ? `${a.od.getDate()}. ${a.od.getMonth() + 1}.` : `${a.od.getDate()}.–${a.do.getDate()}.`;
      const dny = trva ? 'probíhá' : !vice ? DNY[a.od.getDay()]
        : dlouha || jinyMesic ? `do&nbsp;${a.do.getDate()}.&nbsp;${a.do.getMonth() + 1}.${a.do.getFullYear() !== a.od.getFullYear() ? '<br>' + a.do.getFullYear() : ''}`
        : `${DNY[a.od.getDay()]}–${DNY[a.do.getDay()]}`;
      const probiha = !trva && a.od <= dnes && a.do >= dnes;
      html += `<article class="akce" id="karta-${esc(a.id)}">
        <div class="datum${trva ? ' trva' : ''}"><b>${den}</b><span>${dny}</span></div>
        <div class="akce-obsah">
          ${stitekDruhu(a)}<h3>${bezpecnyOdkaz(a.odkaz) ? `<a href="${esc(bezpecnyOdkaz(a.odkaz))}" target="_blank" rel="noopener" title="Pozvánka u pořadatele">${esc(a.nazev)}</a>` : esc(a.nazev)}${probiha ? `<span class="probiha">${vice ? 'Probíhá' : 'Dnes'}</span>` : ''}${stitekNove(a)}</h3>
          <p class="kde">${esc(fRozsah(a))}${a.cas ? ', ' + esc(a.cas) : ''} · ${esc([a.misto, a.obec].filter(Boolean).join(', '))}</p>
          ${a.popis ? `<p class="popis">${esc(a.popis)}</p>` : ''}
          <div class="odkazy">
            ${bezpecnyOdkaz(a.dalsi) ? `<a href="${esc(bezpecnyOdkaz(a.dalsi))}" target="_blank" rel="noopener">Další zdroj</a>` : ''}
            ${!archiv && a.lat != null ? `<button type="button" data-mapa="${esc(a.id)}">Ukázat na mapě</button>` : ''}
            ${!archiv ? menuKalendare(a) : ''}
            ${!archiv ? menuSdileni(a) : ''}
          </div>
        </div>
      </article>`;
    });
    elAkce.innerHTML = html;
    elAkce.querySelectorAll('[data-ics]').forEach((b) => b.addEventListener('click', () => stahniIcs(zaznamy.find((z) => z.id === b.dataset.ics))));
    elAkce.querySelectorAll('[data-mapa]').forEach((b) => b.addEventListener('click', () => {
      zapnute.add('akce'); pripravFiltry();
      document.getElementById('mapa').scrollIntoView();
      vyber(zaznamy.find((z) => z.id === b.dataset.mapa), true);
    }));
  }

  /* ---------- aktuality (data/aktuality.csv): nejnovějších šest, na mobilu tři, zbytek po klepnutí ---------- */
  const nezlom = (s) => esc(s).replace(/(^|\s)([ksvzouai])\s/gi, '$1$2&nbsp;').replace(/(\d\.) (?=[a-zá-ž])/g, '$1&nbsp;');
  function vykresliAktuality(radky) {
    const sekce = document.getElementById('aktuality'), dalsi = document.getElementById('dalsi-aktuality');
    if (!sekce) return;
    const zpravy = radky.filter((z) => z.nadpis && bezpecnyOdkaz(z.odkaz) && !(datum(z.plati_do) < dnes && z.plati_do))
      .map((z, i) => ({ ...z, i, kdy: datum(z.datum) })).sort((a, b) => b.kdy - a.kdy || a.i - b.i);
    /* Zpráva o místě nebo akci, kterou Atlas zná, vede i na její záznam (sloupec v_atlasu). */
    const zaznamZpravy = (id) => zaznamy.find((x) => x.id === id && (x.typ === 'misto' || (x.typ === 'akce' && x.do >= dnes)));
    const doAtlasu = (z) => {
      const x = zaznamZpravy(z.v_atlasu);
      return x ? ` <a class="do-atlasu" href="#${x.typ === 'akce' ? 'karta-' : ''}${esc(x.id)}" data-zaznam="${esc(x.id)}">${x.typ === 'akce' ? 'Ukázat v&nbsp;kalendáři' : 'Ukázat na&nbsp;mapě'}</a>` : '';
    };
    document.getElementById('seznam-aktualit').innerHTML = zpravy.map((z) => `<article class="aktualita">
        <p class="zdroj"><b>${esc(z.rubrika)}</b><span>${esc(z.zdroj)}</span>${bezpecnyOdkaz(z.odkaz2) ? `<a href="${esc(bezpecnyOdkaz(z.odkaz2))}" target="_blank" rel="noopener">${esc(z.zdroj2)}</a>` : ''}</p>
        <h3><a href="${esc(bezpecnyOdkaz(z.odkaz))}" target="_blank" rel="noopener">${nezlom(z.nadpis)}</a></h3>
        <p>${nezlom(z.text)}${doAtlasu(z)}</p>
      </article>`).join('');
    sekce.querySelectorAll('[data-zaznam]').forEach((a) => a.addEventListener('click', (e) => {
      const x = zaznamZpravy(a.dataset.zaznam); if (!x) return;
      e.preventDefault();
      if (x.typ === 'akce') {
        archiv = false; druhFiltr = ''; vykresliAkce();
        document.getElementById('karta-' + x.id).scrollIntoView();
        return;
      }
      x.kategorie.forEach((k) => zapnute.add(k)); pripravFiltry();
      document.getElementById('mapa').scrollIntoView();
      vyber(x, true);
    }));
    dalsi.hidden = zpravy.length <= 3;
    dalsi.classList.toggle('jen-mobil', zpravy.length <= 6);
    dalsi.addEventListener('click', () => {
      const prvni = [...sekce.querySelectorAll('.aktualita')].find((x) => !x.offsetParent);
      sekce.classList.add('vse'); dalsi.hidden = true;
      if (prvni) prvni.querySelector('a').focus({ preventScroll: true });
    });
    sekce.classList.toggle('prazdna', !zpravy.length);
  }

  /* ---------- e-shopy (data/eshopy.csv), samostatný seznam mimo mapu ---------- */
  let ESHOPY = [];
  const SORTIMENT = { rouno: 'Rouno', cesanec: 'Česanec', prize: 'Příze' };
  const POMUCKY = { jehlice: 'Jehlice', vretanka: 'Vřetánka', kolovratky: 'Kolovrátky', cesani: 'Pomůcky na česání', plsteni: 'Pomůcky na plstění', stavy: 'Tkalcovské stavy' };
  const KOLOVRATKY = new Set(['Ashford', 'Kromski', 'Louët', 'Schacht', 'Lendrum', 'Majacraft', 'Spinolution', 'Electric Eel']);
  const TYP_JEDEN = { chov: 'Z farmy', tvurce: 'Ruční výroba', obchod: 'Obchod' };
  const ZEME = { CZ: 'Česko', SK: 'Slovensko' };
  const eFiltr = { sortiment: new Set(), pomucky: new Set(), zeme: '', hledany: '', oblibene: false };
  /* Oblíbené e-shopy: ukládají se jen v prohlížeči návštěvníka (localStorage), nic se neodesílá. */
  const KLIC_OBLIBENE = 'atlasvlny-oblibene-eshopy';
  const OBLIBENE = new Set((() => { try { return JSON.parse(localStorage.getItem(KLIC_OBLIBENE) || '[]'); } catch (e) { return []; } })());
  const ulozOblibene = () => { try { localStorage.setItem(KLIC_OBLIBENE, JSON.stringify([...OBLIBENE])); } catch (e) { /* prohlížeč ukládání nedovolí */ } };
  const SRDCE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>';
  function obnovTlacitkoOblibenych() {
    const b = document.getElementById('eshop-oblibene'); if (!b) return;
    b.setAttribute('aria-pressed', eFiltr.oblibene);
    b.querySelector('.pocet').textContent = OBLIBENE.size ? OBLIBENE.size : '';
  }
  const elEshopy = document.getElementById('seznam-eshopu');
  const seznamZ = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
  /* Jedna řada filtrů: Vše, materiál a pomůcky. Vše zruší výběr v obou skupinách. */
  const tlOblibene = document.getElementById('eshop-oblibene');
  const KRATCE = { cesani: 'Česání', plsteni: 'Plstění', stavy: 'Stavy' }; // v liště sekce je málo místa
  function eshopChipy() {
    const el = document.getElementById('eshop-sortiment'); if (!el) return;
    const chip = (sk, k, n, on) => `<button type="button" class="chip chip-vse" data-sk="${sk}" data-k="${k}" aria-pressed="${on}"${KRATCE[k] ? ` aria-label="${n}" title="${n}"` : ''}><span${KRATCE[k] ? ` data-kratce="${KRATCE[k]}"` : ''}>${n}</span></button>`;
    el.innerHTML = chip('', 'vse', 'Vše', !eFiltr.sortiment.size && !eFiltr.pomucky.size)
      + Object.entries(SORTIMENT).map(([k, n]) => chip('sortiment', k, n, eFiltr.sortiment.has(k))).join('')
      + Object.entries(POMUCKY).map(([k, n]) => chip('pomucky', k, n, eFiltr.pomucky.has(k))).join('');
    if (tlOblibene) el.firstElementChild.after(tlOblibene); /* Oblíbené hned vedle Vše */
    el.querySelectorAll('button[data-k]').forEach((b) => b.addEventListener('click', () => {
      if (!b.dataset.sk) { eFiltr.sortiment.clear(); eFiltr.pomucky.clear(); }
      else { const m = eFiltr[b.dataset.sk], k = b.dataset.k; m.has(k) ? m.delete(k) : m.add(k); }
      eshopChipy(); vykresliEshopy();
    }));
  }
  /* Zaškrtávací výběr značek u e-shopů, stejný vzhled jako výběr značek u mapy. */
  function eshopVyber(jmeno, pole, vseText, popisek) {
    const v = { vybrane: new Set(), seznam: document.getElementById(jmeno + '-seznam'),
      souhrn: document.getElementById(jmeno + '-souhrn'), hledat: document.getElementById(jmeno + '-hledat') };
    if (!v.seznam) return null;
    v.obnovSouhrn = () => {
      const x = [...v.vybrane];
      v.souhrn.textContent = !x.length ? vseText : x.length <= 2 ? x.join(', ') : `${x.length} vybrané: ${x.slice(0, 2).join(', ')}…`;
      v.souhrn.classList.toggle('aktivni', x.length > 0);
    };
    v.napln = () => {
      const pocty = {};
      ESHOPY.forEach((e) => seznamZ(e[pole]).forEach((x) => { pocty[x] = (pocty[x] || 0) + 1; }));
      v.seznam.innerHTML = Object.keys(pocty).sort((a, b) => a.localeCompare(b, 'cs', { sensitivity: 'base' })).map((x) => { const pop = popisek && popisek(x);
        return `<label class="vyber-polozka" data-hledat="${esc(bezDiakritiky(x + ' ' + (pop || '')))}"><input type="checkbox" value="${esc(x)}"${v.vybrane.has(x) ? ' checked' : ''}>
        <span>${esc(x)}${pop ? ` <small>${esc(pop)}</small>` : ''}</span><span class="pocet">${pocty[x]}</span></label>`; }).join('');
      v.obnovSouhrn();
    };
    v.propousti = (e) => !v.vybrane.size || seznamZ(e[pole]).some((x) => v.vybrane.has(x));
    v.seznam.addEventListener('change', (e) => {
      const c = e.target; if (!c.matches('input[type=checkbox]')) return;
      if (c.checked) v.vybrane.add(c.value); else v.vybrane.delete(c.value);
      v.obnovSouhrn(); vykresliEshopy();
    });
    v.hledat.addEventListener('input', () => {
      const q = bezDiakritiky(v.hledat.value.trim());
      v.seznam.querySelectorAll('.vyber-polozka').forEach((l) => { l.hidden = q && !l.dataset.hledat.includes(q); });
    });
    document.getElementById(jmeno + '-zrusit').addEventListener('click', () => {
      v.vybrane.clear(); v.seznam.querySelectorAll('input').forEach((c) => { c.checked = false; }); v.obnovSouhrn(); vykresliEshopy();
    });
    return v;
  }
  const E_VYBERY = [eshopVyber('eznacka', 'znacky', 'Značky příze', (x) => RADY[x]),
    eshopVyber('epomucka', 'znacky_pomucek', 'Značky pomůcek', (x) => KOLOVRATKY.has(x) ? 'kolovrátky' : 'jehlice a pomůcky')].filter(Boolean);
  const kratkySeznam = (x, n) => x.length <= n ? x.join(', ') : `${x.slice(0, n).join(', ')} a ${x.length - n} dalších`;
  /* Písmeno pro abecední seznam: háčkovaná písmena a Ch jsou v české abecedě samostatná. */
  function pismenoAbecedy(nazev) {
    const n = nazev.trim().toLocaleUpperCase('cs');
    if (n.startsWith('CH')) return 'Ch';
    const p = /[ČŘŠŽ]/.test(n[0]) ? n[0] : bezDiakritiky(n[0]).toUpperCase();
    return p;
  }
  function vykresliEshopy() {
    if (!elEshopy) return;
    const vid = ESHOPY.filter((e) => {
      if (eFiltr.oblibene && !OBLIBENE.has(e.id)) return false;
      if (eFiltr.zeme && e.zeme !== eFiltr.zeme) return false;
      if (eFiltr.sortiment.size && !seznamZ(e.sortiment).some((k) => eFiltr.sortiment.has(k))) return false;
      if (eFiltr.pomucky.size && !seznamZ(e.pomucky).some((k) => eFiltr.pomucky.has(k))) return false;
      if (!E_VYBERY.every((v) => v.propousti(e))) return false;
      if (eFiltr.hledany && !bezDiakritiky([e.nazev, e.odkud, e.popis, e.znacky, e.znacky_pomucek].join(' ')).includes(eFiltr.hledany)) return false;
      return true;
    }).sort((a, b) => a.nazev.localeCompare(b.nazev, 'cs'));
    const n = vid.length, tvar = n === 1 ? 'e-shop' : (n >= 2 && n <= 4 ? 'e-shopy' : 'e-shopů');
    const elPocet = document.getElementById('eshop-pocet'); if (elPocet) elPocet.textContent = `${n} ${tvar}`;
    obnovTlacitkoOblibenych();
    if (!n) {
      elEshopy.innerHTML = eFiltr.oblibene && !OBLIBENE.size
        ? '<div class="prazdne-oblibene"><img src="ikony/planeta.svg" width="240" height="167" alt=""><p>Zatím nemáte žádné oblíbené e-shopy.<br>Označíte je srdíčkem u e-shopu.</p></div>'
        : '<p class="prazdne">Tomuhle výběru nic neodpovídá.</p>';
      return;
    }
    let predchozi = '';
    elEshopy.innerHTML = vid.map((e) => {
      const web = bezpecnyOdkaz(e.web);
      const naMapu = e.misto_id && zaznamy.some((z) => z.id === 'm-' + e.misto_id);
      const stitky = [...seznamZ(e.sortiment).map((k) => SORTIMENT[k]), ...seznamZ(e.pomucky).map((k) => POMUCKY[k])].filter(Boolean);
      const zn = seznamZ(e.znacky), znp = seznamZ(e.znacky_pomucek);
      const kde = [e.odkud, ZEME[e.zeme]].filter(Boolean).join(', ');
      const obl = OBLIBENE.has(e.id);
      const pismeno = pismenoAbecedy(e.nazev), nove = pismeno !== predchozi; predchozi = pismeno;
      const prodava = stitky.map((x, i) => i ? x.charAt(0).toLowerCase() + x.slice(1) : x).join(', ');
      return `<article class="eshop${nove ? ' eshop-prvni' : ''}">
        <div class="eshop-pismeno" aria-hidden="true">${nove ? esc(pismeno) : ''}</div>
        <div class="eshop-kdo">
          <h3><a href="${esc(web)}" target="_blank" rel="noopener">${esc(e.nazev)}</a></h3>
          <p class="kde">${esc([TYP_JEDEN[e.typ], kde].filter(Boolean).join(' · '))}</p>
          ${naMapu ? `<div class="odkazy"><button type="button" data-misto="${esc(e.misto_id)}">Ukázat na mapě</button></div>` : ''}
        </div>
        <div class="eshop-co">
          ${prodava ? `<p class="prodava">${esc(prodava)}</p>` : ''}
          ${e.popis ? `<p>${esc(e.popis)}</p>` : ''}
        </div>
        <div class="eshop-znacky">
          ${zn.length ? `<p class="znacky-eshopu"><strong>Značky příze:</strong> ${esc(kratkySeznam(zn, 8))}</p>` : ''}
          ${znp.length ? `<p class="znacky-eshopu"><strong>Značky pomůcek:</strong> ${esc(znp.join(', '))}</p>` : ''}
        </div>
        <button type="button" class="srdce" data-oblibeny="${esc(e.id)}" aria-pressed="${obl}" aria-label="${obl ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}: ${esc(e.nazev)}" title="${obl ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}">${SRDCE}</button>
      </article>`;
    }).join('');
    elEshopy.querySelectorAll('[data-oblibeny]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.oblibeny;
      if (OBLIBENE.has(id)) OBLIBENE.delete(id); else OBLIBENE.add(id);
      ulozOblibene();
      if (eFiltr.oblibene) { vykresliEshopy(); return; }
      const obl = OBLIBENE.has(id), t = obl ? 'Odebrat z oblíbených' : 'Přidat do oblíbených';
      b.setAttribute('aria-pressed', obl); b.title = t; b.setAttribute('aria-label', t + ': ' + (ESHOPY.find((e) => e.id === id) || {}).nazev);
      obnovTlacitkoOblibenych();
    }));
    elEshopy.querySelectorAll('[data-misto]').forEach((b) => b.addEventListener('click', () => {
      const z = zaznamy.find((x) => x.id === 'm-' + b.dataset.misto); if (!z) return;
      z.kategorie.forEach((k) => zapnute.add(k)); pripravFiltry();
      document.getElementById('mapa').scrollIntoView();
      vyber(z, true);
    }));
  }
  eshopChipy();
  document.getElementById('eshop-oblibene')?.addEventListener('click', () => { eFiltr.oblibene = !eFiltr.oblibene; vykresliEshopy(); });
  document.getElementById('eshop-hledat')?.addEventListener('input', (e) => { eFiltr.hledany = bezDiakritiky(e.target.value.trim()); vykresliEshopy(); });
  document.querySelectorAll('#eshopy [data-zeme]').forEach((b) => b.addEventListener('click', () => {
    eFiltr.zeme = b.dataset.zeme;
    document.querySelectorAll('#eshopy [data-zeme]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    vykresliEshopy();
  }));

  /* ---------- vložení na web, stav dat ---------- */
  const adresa = location.hostname.endsWith('atlasvlny.cz') ? 'https://atlasvlny.cz/' : new URL('./', location.href).href.split('?')[0];
  const kod = `<iframe src="${adresa}?vlozeni" width="100%" height="520" style="border:0;border-radius:12px" loading="lazy" title="Atlas vlny – mapa"></iframe>`;
  const elKod = document.getElementById('kod-vlozeni');
  if (elKod) elKod.textContent = kod;
  document.getElementById('kopirovat')?.addEventListener('click', (e) => {
    navigator.clipboard?.writeText(kod).then(() => { e.target.textContent = 'Zkopírováno'; }, () => { e.target.textContent = 'Označte kód a zkopírujte ručně'; });
  });

  function stavDat() {
    const el = document.getElementById('stav-dat'); if (!el) return;
    const mista = zaznamy.filter((z) => z.typ === 'misto').length;
    const akce = zaznamy.filter((z) => z.typ === 'akce').length;
    const tvar = (n, a, b, c) => n === 1 ? a : (n >= 2 && n <= 4 ? b : c);
    el.textContent = `V atlasu je teď ${mista} ${tvar(mista, 'místo', 'místa', 'míst')}, ${akce} ${tvar(akce, 'akce', 'akce', 'akcí')} a ${ESHOPY.length} ${tvar(ESHOPY.length, 'e-shop', 'e-shopy', 'e-shopů')}.` + (ravelryDatum ? ` Vrstva Ravelry je aktuální k ${fDatum(ravelryDatum)}.` : ' Vrstva Ravelry zatím čeká na první sčítání.') + (beraniDatum ? ` Vrstva Chovy beranů (CZ) vychází z registru plemeníků SCHOK k ${fDatum(beraniDatum)}.` : '');
  }

  if (vlozeni) {
    const a = document.createElement('a');
    a.className = 'vlastni-odkaz'; a.href = './'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Atlas vlny ↗';
    document.querySelector('.mapa-mrizka').appendChild(a);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || !/^https?:/i.test(a.href) || a.hostname === location.hostname) return;
    const eshop = a.closest('article.eshop');
    if (eshop) {
      const es = ESHOPY.find((x) => x.id === eshop.querySelector('[data-oblibeny]')?.dataset.oblibeny);
      if (es) { zmer('eshop: ' + jmenoUdalosti({ typ: 'eshop', nazev: es.nazev, odkud: es.odkud })); return; }
    }
    const karta = a.closest('article.akce');
    const z = karta ? zaznamy.find((x) => 'karta-' + x.id === karta.id) : (elPanel.contains(a) ? vybrany : null);
    const text = a.textContent.trim().toLowerCase().slice(0, 40);
    zmer(z ? `${text}: ${jmenoUdalosti(z)}` : `odkaz: ${a.hostname.replace(/^www\./, '')}`);
  });
  window.addEventListener('hashchange', () => { posunuto = false; otevriZHashe(); });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('details.dokal[open], details.vyber-znacek[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; });
  });
}
