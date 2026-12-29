// Kategori oranları src/domain/water.ts içindeki DAMLA modeliyle aynıdır.
const SOURCE_LABELS = {
  wfn: 'WFN küresel ürün grubu ortalaması',
  literature: 'Hakemli literatür aralığının orta noktası',
  estimate: 'Benzer kategoriden yaklaşık tahmin',
};

const PRODUCTS = [
  { id: 'beef', name: 'Sığır eti', rate: 15415, unit: 'L/kg', source: 'wfn', alts: ['chicken', 'legume', 'egg'] },
  { id: 'lamb', name: 'Kuzu eti', rate: 10412, unit: 'L/kg', source: 'wfn', alts: ['chicken', 'legume', 'fish'] },
  { id: 'chicken', name: 'Tavuk / hindi', rate: 4325, unit: 'L/kg', source: 'wfn', alts: ['legume', 'egg', 'fish'] },
  { id: 'fish', name: 'Balık', rate: 3000, unit: 'L/kg', source: 'estimate', alts: ['chicken', 'legume'] },
  { id: 'egg', name: 'Yumurta', rate: 3265, unit: 'L/kg', source: 'wfn', alts: ['legume', 'milk'] },
  { id: 'legume', name: 'Baklagil (mercimek, nohut, fasulye)', rate: 4055, unit: 'L/kg', source: 'wfn', alts: ['bread', 'vegetable', 'egg'] },
  { id: 'nuts', name: 'Kuruyemiş (badem, fındık)', rate: 9063, unit: 'L/kg', source: 'wfn', alts: ['legume', 'egg'] },
  { id: 'coffee', name: 'Kahve çekirdeği', rate: 18925, unit: 'L/kg', source: 'wfn', alts: ['tea', 'water'] },
  { id: 'tea', name: 'Kuru çay yaprağı', rate: 8856, unit: 'L/kg', source: 'wfn', alts: ['water', 'juice'] },
  { id: 'juice', name: 'Meyve suyu', rate: 1000, unit: 'L/kg', source: 'estimate', alts: ['water', 'tea'] },
  { id: 'water', name: 'İçme suyu', rate: 1, unit: 'L/L', source: 'estimate', alts: [] },
  { id: 'soda', name: 'Gazlı içecek (kola)', rate: 450, unit: 'L/L', source: 'literature', alts: ['water', 'juice'] },
  { id: 'milk', name: 'Süt / yoğurt', rate: 1020, unit: 'L/kg', source: 'estimate', alts: ['egg', 'legume'] },
  { id: 'cheese', name: 'Peynir', rate: 3178, unit: 'L/kg', source: 'wfn', alts: ['milk', 'egg'] },
  { id: 'butter', name: 'Tereyağı', rate: 5553, unit: 'L/kg', source: 'wfn', alts: ['milk', 'cheese'] },
  { id: 'chocolate', name: 'Çikolata / kakao', rate: 17196, unit: 'L/kg', source: 'wfn', alts: ['biscuit', 'banana'] },
  { id: 'biscuit', name: 'Bisküvi / kek', rate: 2000, unit: 'L/kg', source: 'estimate', alts: ['bread', 'apple'] },
  { id: 'sugar', name: 'Şeker / şekerleme', rate: 1500, unit: 'L/kg', source: 'estimate', alts: ['apple', 'fruit'] },
  { id: 'rice', name: 'Pirinç', rate: 2497, unit: 'L/kg', source: 'wfn', alts: ['pasta', 'bread'] },
  { id: 'pasta', name: 'Makarna', rate: 1849, unit: 'L/kg', source: 'wfn', alts: ['bread', 'vegetable'] },
  { id: 'bread', name: 'Ekmek / tahıl', rate: 1608, unit: 'L/kg', source: 'estimate', alts: ['pasta', 'potato'] },
  { id: 'potato', name: 'Patates', rate: 287, unit: 'L/kg', source: 'wfn', alts: ['vegetable', 'bread'] },
  { id: 'vegetable', name: 'Sebze (domates, salatalık)', rate: 322, unit: 'L/kg', source: 'wfn', alts: ['potato', 'legume'] },
  { id: 'apple', name: 'Elma', rate: 822, unit: 'L/kg', source: 'wfn', alts: ['banana', 'fruit'] },
  { id: 'banana', name: 'Muz', rate: 790, unit: 'L/kg', source: 'wfn', alts: ['apple', 'fruit'] },
  { id: 'fruit', name: 'Diğer meyve (portakal, çilek)', rate: 960, unit: 'L/kg', source: 'estimate', alts: ['apple', 'banana'] },
  { id: 'olive', name: 'Zeytinyağı', rate: 14431, unit: 'L/kg', source: 'wfn', alts: ['oil'] },
  { id: 'oil', name: 'Bitkisel yağ', rate: 6792, unit: 'L/kg', source: 'estimate', alts: ['olive'] },
];

const POPULAR = ['beef', 'coffee', 'chocolate', 'cheese', 'rice', 'soda', 'water', 'potato'];
const byId = new Map(PRODUCTS.map((p) => [p.id, p]));

const trLower = (value) => value.toLocaleLowerCase('tr-TR');
const fmt = (value) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 }).format(value);
const litres = (product, amount) => (product.rate * amount) / 1000;

const $ = (sel) => document.querySelector(sel);

/* ---------- Başa dön ---------- */
const toTopLinks = document.querySelectorAll('.to-top, a.brand');
toTopLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', window.location.pathname + window.location.search);
  });
});

function normalizeSearch(value) {
  return trLower(value)
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

/* ---------- Ürün arama ---------- */
const searchInput = $('#product-search');
const resultsBox = $('#product-results');
const searchBtn = $('#search-btn');
let currentId = null;
let searchTimer = null;

function findProducts(query) {
  const q = normalizeSearch(query.trim());
  if (!q) return PRODUCTS.slice(0, 8);
  return PRODUCTS.filter((p) => normalizeSearch(`${p.name} ${p.id}`).includes(q));
}

function renderResults(list) {
  if (!list.length) {
    resultsBox.innerHTML = '<p class="hint" style="padding:12px 14px;margin:0;">Eşleşen ürün bulunamadı. Farklı bir kelime dene.</p>';
    resultsBox.hidden = false;
    return;
  }
  resultsBox.innerHTML = list
    .map((p) => `<button type="button" class="result-item" role="option" data-id="${p.id}">
        <span>${p.name}</span><small>${fmt(p.rate)} ${p.unit}</small>
      </button>`)
    .join('');
  resultsBox.hidden = false;
}

function selectProduct(id, { scroll = false, query = '' } = {}) {
  const product = byId.get(id);
  if (!product) return;
  currentId = id;
  resultsBox.hidden = true;
  if (query) searchInput.value = query;
  renderResult();
  if (scroll) {
    $('#lookup-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function updateAmount() {
  const amount = Number($('#amount').value);
  const unit = $('#unit').value;
  const product = byId.get(currentId);
  if (product && product.unit === 'L/L' && unit !== 'ml') {
    $('#unit').value = 'ml';
  }
  renderResult();
}

function renderResult() {
  const empty = $('#result-empty');
  const body = $('#result-body');
  const product = byId.get(currentId);
  if (!product) {
    empty.hidden = false;
    body.hidden = true;
    return;
  }
  const rawAmount = Number($('#amount').value);
  const amount = Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : 0;
  const unit = product.unit === 'L/L' ? 'ml' : 'g';
  const unitLabel = product.unit === 'L/L' ? 'ml' : 'g';
  const value = litres(product, amount);

  empty.hidden = true;
  body.hidden = false;
  $('#result-category').textContent = 'Tahmini kategori ortalaması';
  $('#result-name').textContent = product.name;
  $('#result-litres').textContent = fmt(value);
  $('#result-formula').textContent = `${fmt(product.rate)} ${product.unit} × ${fmt(amount)} ${unitLabel} ÷ 1000 = ${fmt(value)} L`;
  $('#result-source').textContent = `Kaynak: ${SOURCE_LABELS[product.source]} · Kategori eşleşme güveni: orta`;

  const alts = product.alts
    .map((id) => byId.get(id))
    .filter(Boolean)
    .filter((alt) => alt.rate < product.rate);

  $('#result-alts').innerHTML = alts.length
    ? alts
        .map((alt) => {
          const altValue = litres(alt, amount);
          const saved = value - altValue;
          return `<li><b>${alt.name} — ${fmt(altValue)} L</b><span>${fmt(saved)} L daha az</span></li>`;
        })
        .join('')
    : '<li><b>Bu kategoride daha düşük izli öneri yok</b><span>—</span></li>';

  // Birim kilitleme: sıvı ürünlerde ml
  if (product.unit === 'L/L') {
    $('#unit').value = 'ml';
    $('#unit').options[0].disabled = true;
  } else {
    $('#unit').options[0].disabled = false;
  }
  void unit;
}

if (searchInput) {
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderResults(findProducts(searchInput.value)), 120);
  });
  searchInput.addEventListener('focus', () => renderResults(findProducts(searchInput.value)));
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const list = findProducts(searchInput.value);
      renderResults(list);
      if (list.length) selectProduct(list[0].id, { query: list[0].name });
    }
    if (event.key === 'Escape') resultsBox.hidden = true;
  });
  searchBtn.addEventListener('click', () => {
    const list = findProducts(searchInput.value);
    renderResults(list);
    if (list.length) selectProduct(list[0].id, { query: list[0].name });
  });
  resultsBox.addEventListener('click', (event) => {
    const btn = event.target.closest('.result-item');
    if (btn) selectProduct(btn.dataset.id);
  });
  $('#amount').addEventListener('input', updateAmount);
  $('#unit').addEventListener('change', updateAmount);

  const chips = $('#popular-chips');
  chips.innerHTML = POPULAR.map((id) => `<button type="button" class="chip" data-id="${id}">${byId.get(id).name.split(' (')[0]}</button>`).join('');
  chips.addEventListener('click', (event) => {
    const btn = event.target.closest('.chip');
    if (!btn) return;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));
    selectProduct(btn.dataset.id, { scroll: window.innerWidth < 860 });
  });

  // İlk açılışta örnek bir ürün seçili gelsin
  selectProduct('beef');
}

/* ---------- Sayaçlar ---------- */
const counters = document.querySelectorAll('[data-count]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateCounter(el) {
  const target = Number(el.dataset.count);
  if (reduceMotion) {
    el.textContent = String(target);
    return;
  }
  const duration = 1100;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => counterObserver.observe(el));

  const chart = $('#chart');
  if (chart) {
    const chartObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            chart.classList.add('animate');
            chart.querySelectorAll('.bar').forEach((bar) => bar.classList.add('visible'));
            chartObserver.unobserve(chart);
          }
        });
      },
      { threshold: 0.3 },
    );
    chartObserver.observe(chart);
  }
} else {
  counters.forEach((el) => {
    el.textContent = el.dataset.count;
  });
  const chart = $('#chart');
  if (chart) {
    chart.classList.add('animate');
    chart.querySelectorAll('.bar').forEach((bar) => bar.classList.add('visible'));
  }
}
