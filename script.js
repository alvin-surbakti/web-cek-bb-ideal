const ICONS = {
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>'
};

const I18N = {
  id: {
    skipLink: 'Lewati ke konten utama',
    tabCalc: 'Hitung',
    tabTracker: 'Pelacak',
    tabGuide: 'Zona',
    title: 'Kalkulator BB & Kalori',
    subtitle: 'Masukkan data tubuh untuk melihat rentang berat ideal, IMT, lemak tubuh, dan target kalori harian.',
    labelName: 'Nama (opsional)',
    namePlaceholder: 'Contoh: Ronal',
    labelAge: 'Usia (tahun)',
    labelGender: 'Jenis kelamin',
    male: 'Pria',
    female: 'Wanita',
    labelHeight: 'Tinggi (cm)',
    labelWeight: 'Berat (kg)',
    labelActivity: 'Aktivitas',
    actSedentary: 'Jarang gerak',
    actLight: 'Ringan (1–3x/mgg)',
    actMod: 'Sedang (3–5x/mgg)',
    actActive: 'Aktif (6–7x/mgg)',
    labelGoal: 'Tujuan',
    goalCut: 'Turun berat',
    goalMaintain: 'Jaga berat',
    goalBulk: 'Naik berat',
    btnCheck: 'Hitung hasil',
    btnReset: 'Reset',
    kpiIdeal: 'Rentang BB ideal (Broca)',
    kpiBmi: 'IMT (BMI)',
    kpiBf: 'Est. lemak tubuh',
    kpiBfMinor: 'Est. lemak (dewasa)',
    kpiWater: 'Air harian',
    kpiBmr: 'BMR dasar',
    meterTitle: 'Posisi IMT',
    kpiCal: 'Target kalori harian',
    macroProtein: 'Protein',
    macroCarbs: 'Karbo',
    macroFat: 'Lemak',
    lblUnder: 'Kurus',
    lblNormal: 'Normal',
    lblOver: 'Berlebih',
    lblObese: 'Obesitas',
    btnShare: 'Salin ringkasan',
    goalTrackerTitle: 'Target berat badan',
    goalTrackerSub: 'Catat target berat dan pantau selisih dari pengukuran terakhir.',
    goalInputLabel: 'Target berat (kg)',
    btnSaveGoal: 'Simpan target',
    goalEmptyNote: 'Hitung berat di tab Hitung lalu simpan target untuk melihat progres.',
    waterTrackerTitle: 'Asupan air harian',
    waterTrackerSub: '1 gelas = 250 ml. Angka kembali ke 0 setiap pergantian hari.',
    btnAddGlass: 'Catat +250 ml',
    trendTitle: 'Tren berat badan',
    historyTitle: 'Riwayat pengukuran',
    historySub: 'Disimpan offline di perangkat ini (maks. 20 entri).',
    clearAll: 'Hapus semua',
    emptyHistory: 'Belum ada riwayat tersimpan.',
    hrTitle: 'Zona detak jantung',
    refTitle: 'Standar IMT & panduan',
    refSub: 'Kategori Indeks Massa Tubuh yang dipakai aplikasi ini.',
    thCategory: 'Kategori',
    thRange: 'Rentang IMT',
    footerNote: 'Hasil bersifat estimasi kebugaran umum, bukan diagnosis medis.',
    defaultName: 'Pengguna',
    errAge: 'Isi usia 5 – 110 tahun.',
    errHeight: 'Isi tinggi 105 – 230 cm.',
    errWeight: 'Isi berat 15 – 250 kg.',
    errGoal: 'Isi target 20 – 250 kg.',
    copied: 'Ringkasan disalin.',
    copyFail: 'Gagal menyalin otomatis.',
    goalSaved: 'Target tersimpan.',
    glassUnit: 'gelas',
    yoUnit: 'th',
    delLabel: 'Hapus entri',
    guideTips: [
      'Penurunan berat bertahap sekitar 0,5–1 kg per minggu (defisit 300–500 kcal/hari).',
      'Jaga asupan protein harian agar massa otot tetap terpelihara.',
      'Minum sekitar 30–35 ml air per kg berat badan setiap hari.',
      'Padukan kardio ringan di zona Fat Burn (60–70% HR maks) dengan latihan beban.'
    ]
  },
  en: {
    skipLink: 'Skip to main content',
    tabCalc: 'Calculate',
    tabTracker: 'Tracker',
    tabGuide: 'Zones',
    title: 'Weight & Calorie Calculator',
    subtitle: 'Enter your body metrics to calculate ideal weight range, BMI, body fat, and daily calorie target.',
    labelName: 'Name (optional)',
    namePlaceholder: 'e.g. Alex',
    labelAge: 'Age (years)',
    labelGender: 'Sex',
    male: 'Male',
    female: 'Female',
    labelHeight: 'Height (cm)',
    labelWeight: 'Weight (kg)',
    labelActivity: 'Activity',
    actSedentary: 'Sedentary',
    actLight: 'Light (1–3x/wk)',
    actMod: 'Moderate (3–5x/wk)',
    actActive: 'Active (6–7x/wk)',
    labelGoal: 'Goal',
    goalCut: 'Lose weight',
    goalMaintain: 'Maintain',
    goalBulk: 'Gain weight',
    btnCheck: 'Calculate',
    btnReset: 'Reset',
    kpiIdeal: 'Ideal weight range (Broca)',
    kpiBmi: 'BMI',
    kpiBf: 'Est. body fat',
    kpiBfMinor: 'Est. body fat (adult eq.)',
    kpiWater: 'Daily water',
    kpiBmr: 'Base BMR',
    meterTitle: 'BMI position',
    kpiCal: 'Daily calorie target',
    macroProtein: 'Protein',
    macroCarbs: 'Carbs',
    macroFat: 'Fat',
    lblUnder: 'Underweight',
    lblNormal: 'Normal',
    lblOver: 'Overweight',
    lblObese: 'Obese',
    btnShare: 'Copy summary',
    goalTrackerTitle: 'Weight goal',
    goalTrackerSub: 'Set a target weight and track distance from your latest entry.',
    goalInputLabel: 'Target weight (kg)',
    btnSaveGoal: 'Save target',
    goalEmptyNote: 'Log your weight in Calculate and save a target to start tracking.',
    waterTrackerTitle: 'Daily water log',
    waterTrackerSub: '1 glass = 250 ml. Resets automatically each day.',
    btnAddGlass: 'Log +250 ml',
    trendTitle: 'Weight trend',
    historyTitle: 'Measurement history',
    historySub: 'Stored offline on this device (max. 20 entries).',
    clearAll: 'Clear all',
    emptyHistory: 'No measurements saved yet.',
    hrTitle: 'Heart rate zones',
    refTitle: 'BMI ranges & notes',
    refSub: 'Body Mass Index thresholds used across this app.',
    thCategory: 'Category',
    thRange: 'BMI range',
    footerNote: 'Estimates are for general fitness guidance, not medical diagnosis.',
    defaultName: 'User',
    errAge: 'Enter age 5 – 110.',
    errHeight: 'Enter height 105 – 230 cm.',
    errWeight: 'Enter weight 15 – 250 kg.',
    errGoal: 'Enter target 20 – 250 kg.',
    copied: 'Summary copied.',
    copyFail: 'Could not copy automatically.',
    goalSaved: 'Target saved.',
    glassUnit: 'glasses',
    yoUnit: 'yo',
    delLabel: 'Delete entry',
    guideTips: [
      'A steady weight loss pace is 0.5–1 kg per week (300–500 kcal daily deficit).',
      'Keep daily protein consistent to preserve lean muscle mass.',
      'Aim for roughly 30–35 ml of water per kg of body weight each day.',
      'Pair Fat Burn zone cardio (60–70% max HR) with resistance training.'
    ]
  }
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getLocalDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getInitialTheme() {
  const saved = localStorage.getItem('bb_theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

let currentLang = localStorage.getItem('bb_lang') === 'en' ? 'en' : 'id';
let currentTheme = getInitialTheme();
let historyData = loadJSON('bb_history', []);
let goalState = loadJSON('bb_goal', null);
let lastAge = Number(localStorage.getItem('bb_last_age')) || 21;
let lastResult = null;

const todayKey = getLocalDateKey();
let waterState = loadJSON('bb_water', null);
if (!waterState || waterState.date !== todayKey) {
  waterState = { date: todayKey, glasses: 0, targetGlasses: 8 };
  localStorage.setItem('bb_water', JSON.stringify(waterState));
}

const form = document.getElementById('calc-form');
const btnReset = document.getElementById('btn-reset');
const btnLang = document.getElementById('btn-lang');
const btnTheme = document.getElementById('btn-theme');
const btnShare = document.getElementById('btn-share');
const btnClearHistory = document.getElementById('btn-clear-history');
const historyList = document.getElementById('history-list');
const toastEl = document.getElementById('toast');
const layoutGrid = document.getElementById('layout-grid');
const resultCard = document.getElementById('result-card');

const inputs = {
  nama: document.getElementById('input-nama'),
  usia: document.getElementById('input-usia'),
  tb: document.getElementById('input-tb'),
  bb: document.getElementById('input-bb'),
  activity: document.getElementById('input-activity'),
  goal: document.getElementById('input-goal')
};

const errors = {
  usia: document.getElementById('err-usia'),
  tb: document.getElementById('err-tb'),
  bb: document.getElementById('err-bb')
};

function statusMeta(key) {
  const d = I18N[currentLang];
  if (key === 'under') return { label: d.lblUnder, cls: 'is-warn' };
  if (key === 'over') return { label: d.lblOver, cls: 'is-warn' };
  if (key === 'obese') return { label: d.lblObese, cls: 'is-danger' };
  return { label: d.lblNormal, cls: 'is-normal' };
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toastEl.hidden = true; }, 2200);
}

// Tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.hidden = panel.id !== `panel-${target}`;
    });
  });
});

function applyTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  btnTheme.innerHTML = currentTheme === 'dark' ? ICONS.sun : ICONS.moon;
  btnTheme.setAttribute('aria-label', currentTheme === 'dark'
    ? (currentLang === 'id' ? 'Aktifkan mode terang' : 'Switch to light mode')
    : (currentLang === 'id' ? 'Aktifkan mode gelap' : 'Switch to dark mode'));
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', currentTheme === 'dark' ? '#0c100e' : '#f6f7f5');
  localStorage.setItem('bb_theme', currentTheme);
}

function applyLang() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  btnLang.textContent = currentLang.toUpperCase();
  btnLang.setAttribute('aria-label', currentLang === 'id' ? 'Ganti ke Bahasa Inggris' : 'Switch to Indonesian');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  inputs.nama.placeholder = dict.namePlaceholder;
  localStorage.setItem('bb_lang', currentLang);
  applyTheme();
  renderHistory();
  renderTrend();
  renderGoalTracker();
  renderWaterTracker();
  renderGuide();
  if (lastResult) render(lastResult);
}

function getGender() {
  const checked = document.querySelector('input[name="kelamin"]:checked');
  return checked ? checked.value : 'LK';
}

function clearErrors() {
  Object.keys(errors).forEach((k) => {
    errors[k].textContent = '';
    inputs[k].classList.remove('is-invalid');
  });
}

function validate() {
  clearErrors();
  const dict = I18N[currentLang];
  let ok = true;

  const usia = parseInt(inputs.usia.value, 10);
  const tb = parseFloat(inputs.tb.value);
  const bb = parseFloat(inputs.bb.value);

  if (Number.isNaN(usia) || usia < 5 || usia > 110) {
    errors.usia.textContent = dict.errAge;
    inputs.usia.classList.add('is-invalid');
    ok = false;
  }
  if (Number.isNaN(tb) || tb < 105 || tb > 230) {
    errors.tb.textContent = dict.errHeight;
    inputs.tb.classList.add('is-invalid');
    ok = false;
  }
  if (Number.isNaN(bb) || bb < 15 || bb > 250) {
    errors.bb.textContent = dict.errWeight;
    inputs.bb.classList.add('is-invalid');
    ok = false;
  }

  if (!ok) return null;
  return {
    nama: inputs.nama.value.trim(),
    usia,
    kelamin: getGender(),
    tb,
    bb,
    activity: parseFloat(inputs.activity.value),
    goal: inputs.goal.value
  };
}

function calculate(input) {
  const { usia, kelamin, tb, bb, activity, goal } = input;
  const dasar = tb - 100;
  const broca = kelamin === 'LK' ? dasar - dasar * 0.1 : dasar - dasar * 0.15;
  const batasBawah = Math.ceil(broca);
  const batasAtas = batasBawah + 4;

  const tm = tb / 100;
  const imt = bb / (tm * tm);

  const sexFactor = kelamin === 'LK' ? 1 : 0;
  const bodyFat = Math.max(3, Math.min(60, 1.2 * imt + 0.23 * usia - 10.8 * sexFactor - 5.4)).toFixed(1);

  const waterLiters = (bb * 0.033).toFixed(1);
  const waterGlasses = Math.max(6, Math.round((bb * 33) / 250));

  const bmr = kelamin === 'LK'
    ? Math.round(10 * bb + 6.25 * tb - 5 * usia + 5)
    : Math.round(10 * bb + 6.25 * tb - 5 * usia - 161);
  const maintenance = Math.round(bmr * activity);

  let targetCal = maintenance;
  let pPct = 25, cPct = 50, fPct = 25;
  if (goal === 'cut') {
    targetCal = Math.max(1200, maintenance - 450);
    pPct = 35; cPct = 40; fPct = 25;
  } else if (goal === 'bulk') {
    targetCal = maintenance + 350;
    pPct = 25; cPct = 55; fPct = 20;
  }

  const protein = Math.round((targetCal * (pPct / 100)) / 4);
  const carbs = Math.round((targetCal * (cPct / 100)) / 4);
  const fat = Math.round((targetCal * (fPct / 100)) / 9);

  let statusKey = 'normal';
  if (imt < 18.5) statusKey = 'under';
  else if (imt > 27) statusKey = 'obese';
  else if (imt > 25) statusKey = 'over';

  return {
    nama: input.nama,
    usia, kelamin, tb, bb, batasBawah, batasAtas,
    imt, bodyFat, waterLiters, waterGlasses,
    bmr, targetCal, pPct, cPct, fPct, protein, carbs, fat,
    statusKey
  };
}

function buildAdvice(r) {
  const isId = currentLang === 'id';
  let summary = isId
    ? 'Berat badan berada dalam rentang ideal.'
    : 'Weight is within the ideal range.';
  let tips = isId
    ? ['Jaga porsi makan seimbang sesuai target kalori harian.', 'Pertahankan aktivitas fisik 2–3 kali per minggu.']
    : ['Keep meal portions balanced around your daily calorie target.', 'Maintain physical activity 2–3 times per week.'];

  if (r.statusKey === 'under') {
    const kurang = Number((r.batasBawah - r.bb).toFixed(1));
    summary = isId
      ? (kurang > 0 ? `Perlu naik sekitar ${kurang} kg menuju batas bawah ideal (${r.batasBawah} kg).` : 'IMT di bawah batas normal (18.5).')
      : (kurang > 0 ? `Gain about ${kurang} kg to reach the lower ideal bound (${r.batasBawah} kg).` : 'BMI is below normal (18.5).');
    tips = isId
      ? ['Pilih tujuan naik berat untuk surplus kalori bertahap.', 'Tambahkan sumber protein, karbo kompleks, dan latihan beban ringan.']
      : ['Use the Gain weight option for a steady calorie surplus.', 'Focus on protein, complex carbs, and light resistance training.'];
  } else if (r.statusKey === 'obese') {
    const lebih = Number((r.bb - r.batasAtas).toFixed(1));
    summary = isId
      ? (lebih > 0 ? `Perlu turun sekitar ${lebih} kg menuju batas atas ideal (${r.batasAtas} kg).` : 'IMT berada di kategori obesitas (> 27.0).')
      : (lebih > 0 ? `Lose about ${lebih} kg toward the upper ideal bound (${r.batasAtas} kg).` : 'BMI is in the obese range (> 27.0).');
    tips = isId
      ? ['Kurangi minuman manis, gorengan, dan camilan padat kalori.', 'Mulai jalan cepat 20–30 menit/hari di zona Fat Burn.']
      : ['Cut back on sugary drinks, fried food, and calorie-dense snacks.', 'Start with 20–30 minutes of brisk walking daily.'];
  } else if (r.statusKey === 'over') {
    const lebih = Number((r.bb - r.batasAtas).toFixed(1));
    summary = isId
      ? (lebih > 0 ? `Perlu turun sekitar ${lebih} kg menuju batas atas ideal (${r.batasAtas} kg).` : 'IMT sedikit di atas batas normal (25.0).')
      : (lebih > 0 ? `Lose about ${lebih} kg toward the upper ideal bound (${r.batasAtas} kg).` : 'BMI is slightly above normal (25.0).');
    tips = isId
      ? ['Atur defisit kalori ringan dan kurangi gula tambahan.', 'Rutin kardio ringan 3–4 kali seminggu.']
      : ['Keep a mild calorie deficit and limit added sugar.', 'Do light cardio 3–4 times per week.'];
  } else if (r.bb > r.batasAtas) {
    const lebih = Number((r.bb - r.batasAtas).toFixed(1));
    summary = isId
      ? `IMT normal, namun ${lebih} kg di atas batas Broca (${r.batasAtas} kg).`
      : `BMI is normal, but ${lebih} kg above the Broca upper bound (${r.batasAtas} kg).`;
  } else if (r.bb < r.batasBawah) {
    const kurang = Number((r.batasBawah - r.bb).toFixed(1));
    summary = isId
      ? `IMT normal, namun ${kurang} kg di bawah batas Broca (${r.batasBawah} kg).`
      : `BMI is normal, but ${kurang} kg below the Broca lower bound (${r.batasBawah} kg).`;
  }

  if (r.usia < 18) {
    summary += isId
      ? ' (Usia di bawah 18 th: hanya arahan umum.)'
      : ' (Under 18: general guidance only.)';
  }
  return { summary, tips };
}

function getPointerPercent(imt) {
  if (imt < 18.5) return ((Math.max(14, imt) - 14) / 4.5) * 20;
  if (imt < 25) return 20 + ((imt - 18.5) / 6.5) * 35;
  if (imt < 27) return 55 + ((imt - 25) / 2) * 15;
  return 70 + ((Math.min(35, imt) - 27) / 8) * 30;
}

function render(r) {
  const d = I18N[currentLang];
  const displayName = r.nama || d.defaultName;
  const sm = statusMeta(r.statusKey);
  const adv = buildAdvice(r);

  document.getElementById('res-monogram').textContent = displayName.charAt(0).toUpperCase();
  document.getElementById('res-name').textContent = displayName;
  document.getElementById('res-meta').textContent =
    `${r.kelamin === 'LK' ? d.male : d.female} · ${r.usia} ${d.yoUnit} · ${r.tb} cm · ${r.bb} kg`;

  const statusEl = document.getElementById('res-status');
  statusEl.textContent = sm.label;
  statusEl.className = `status-tag ${sm.cls}`;

  document.getElementById('res-ideal').textContent = `${r.batasBawah} – ${r.batasAtas} kg`;
  document.getElementById('res-imt').textContent = r.imt.toFixed(1);
  document.getElementById('lbl-bf-dt').textContent = r.usia < 18 ? d.kpiBfMinor : d.kpiBf;
  document.getElementById('res-bf').textContent = `${r.bodyFat}%`;
  document.getElementById('res-water').textContent = `${r.waterLiters} L`;
  document.getElementById('res-water-glass').textContent = `${r.waterGlasses} ${d.glassUnit}`;
  document.getElementById('res-bmr').textContent = `${r.bmr} kcal`;
  document.getElementById('res-cal').textContent = `${r.targetCal} kcal`;

  document.getElementById('macro-bar-p').style.width = `${r.pPct}%`;
  document.getElementById('macro-bar-c').style.width = `${r.cPct}%`;
  document.getElementById('macro-bar-f').style.width = `${r.fPct}%`;
  document.getElementById('res-protein').textContent = `${r.protein}g`;
  document.getElementById('res-carbs').textContent = `${r.carbs}g`;
  document.getElementById('res-fat').textContent = `${r.fat}g`;

  document.getElementById('imt-pointer').style.left = `${getPointerPercent(r.imt).toFixed(1)}%`;

  const adviceBox = document.getElementById('res-advice');
  adviceBox.className = `advice ${sm.cls}`;
  document.getElementById('res-advice-summary').textContent = adv.summary;
  document.getElementById('res-advice-tips').innerHTML = adv.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('');
}

// Goal Tracker
function renderGoalTracker() {
  const isId = currentLang === 'id';
  const curLbl = document.getElementById('goal-current-lbl');
  const tgtLbl = document.getElementById('goal-target-lbl');
  const bar = document.getElementById('goal-bar-fill');
  const note = document.getElementById('goal-note');

  const cur = goalState && typeof goalState.currentWeight === 'number' ? goalState.currentWeight : null;
  const tgt = goalState && typeof goalState.targetWeight === 'number' ? goalState.targetWeight : null;

  curLbl.textContent = `${isId ? 'Saat ini' : 'Current'}: ${cur !== null ? cur + ' kg' : '- kg'}`;
  tgtLbl.textContent = `Target: ${tgt !== null ? tgt + ' kg' : '- kg'}`;

  if (tgt === null) {
    bar.style.width = '0%';
    note.textContent = I18N[currentLang].goalEmptyNote;
    return;
  }

  document.getElementById('input-target-bb').value = tgt;
  if (cur === null) {
    bar.style.width = '0%';
    note.textContent = I18N[currentLang].goalEmptyNote;
    return;
  }

  const start = typeof goalState.startWeight === 'number' ? goalState.startWeight : cur;
  const diff = Number(Math.abs(cur - tgt).toFixed(1));
  let pct = 100;
  if (Math.abs(start - tgt) > 0.1) {
    const done = Math.abs(start - cur);
    const total = Math.abs(start - tgt);
    pct = Math.max(4, Math.min(100, Math.round((done / total) * 100)));
    if ((start > tgt && cur > start) || (start < tgt && cur < start)) pct = 0;
  }
  if (diff <= 0.2) pct = 100;

  bar.style.width = `${pct}%`;
  note.textContent = diff <= 0.2
    ? (isId ? 'Target berat badan tercapai.' : 'Target weight reached.')
    : (isId ? `Selisih ${diff} kg menuju target (${pct}% progres).` : `${diff} kg to target (${pct}% progress).`);
}

document.getElementById('btn-save-goal').addEventListener('click', () => {
  const val = parseFloat(document.getElementById('input-target-bb').value);
  if (Number.isNaN(val) || val < 20 || val > 250) {
    showToast(I18N[currentLang].errGoal);
    return;
  }
  const cur = goalState && typeof goalState.currentWeight === 'number' ? goalState.currentWeight : null;
  goalState = { startWeight: cur, currentWeight: cur, targetWeight: val };
  localStorage.setItem('bb_goal', JSON.stringify(goalState));
  renderGoalTracker();
  showToast(I18N[currentLang].goalSaved);
});

// Water Tracker
function renderWaterTracker() {
  const d = I18N[currentLang];
  const g = waterState.glasses;
  const t = waterState.targetGlasses;
  document.getElementById('water-count').textContent = `${g} / ${t} ${d.glassUnit}`;
  document.getElementById('water-ml').textContent = `${g * 250} / ${t * 250} ml`;
  document.getElementById('water-bar-fill').style.width = `${Math.min(100, Math.round((g / t) * 100))}%`;
}

document.getElementById('btn-water-plus').addEventListener('click', () => {
  waterState.glasses = Math.min(30, waterState.glasses + 1);
  localStorage.setItem('bb_water', JSON.stringify(waterState));
  renderWaterTracker();
});

document.getElementById('btn-water-minus').addEventListener('click', () => {
  waterState.glasses = Math.max(0, waterState.glasses - 1);
  localStorage.setItem('bb_water', JSON.stringify(waterState));
  renderWaterTracker();
});

document.getElementById('btn-water-reset').addEventListener('click', () => {
  waterState.glasses = 0;
  localStorage.setItem('bb_water', JSON.stringify(waterState));
  renderWaterTracker();
});

// Weight Trend SVG
function renderTrend() {
  const box = document.getElementById('trend-box');
  const svg = document.getElementById('trend-svg');
  const deltaEl = document.getElementById('trend-delta');

  const points = [...historyData].slice(0, 10).reverse();
  if (points.length < 2) {
    box.hidden = true;
    return;
  }

  box.hidden = false;
  const weights = points.map((p) => Number(p.bb));
  const minW = Math.min(...weights);
  const maxW = Math.max(...weights);
  const range = Math.max(1, maxW - minW);

  const w = 600;
  const h = 150;
  const padX = 24;
  const padY = 22;

  const coords = weights.map((val, i) => {
    const x = padX + (i / (weights.length - 1)) * (w - padX * 2);
    const y = padY + (1 - (val - minW) / range) * (h - padY * 2);
    return [x, y, val];
  });

  const polyline = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const diff = Number((weights[weights.length - 1] - weights[0]).toFixed(1));
  deltaEl.textContent = `${diff > 0 ? '+' : ''}${diff} kg`;

  svg.innerHTML = `
    <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="var(--line)" stroke-width="1" />
    <polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${polyline}" />
    ${coords.map(([x, y, val]) => `
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.5" />
      <text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-family="IBM Plex Mono, monospace" fill="var(--ink-muted)">${val}</text>
    `).join('')}
  `;
}

// Guide & Heart Rate Zones
function renderGuide() {
  const isId = currentLang === 'id';
  const maxHr = 220 - lastAge;
  document.getElementById('hr-sub').textContent = isId
    ? `Berdasarkan usia ${lastAge} tahun (HR maks: ${maxHr} bpm)`
    : `Based on age ${lastAge} (Max HR: ${maxHr} bpm)`;

  const zones = [
    { name: 'Warm Up (50–60%)', desc: isId ? 'Pemanasan & pemulihan ringan' : 'Light warm-up & recovery', min: 0.5, max: 0.6 },
    { name: 'Fat Burn (60–70%)', desc: isId ? 'Jalan cepat & pembakaran lemak' : 'Brisk walking & fat burning', min: 0.6, max: 0.7 },
    { name: 'Cardio (70–80%)', desc: isId ? 'Daya tahan jantung & paru' : 'Cardiovascular endurance', min: 0.7, max: 0.8 },
    { name: 'Peak / HIIT (80–90%)', desc: isId ? 'Interval intensitas tinggi singkat' : 'Short high-intensity intervals', min: 0.8, max: 0.9 }
  ];

  document.getElementById('hr-zones').innerHTML = zones.map((z) => `
    <div class="zone-row">
      <div>
        <strong>${z.name}</strong>
        <span>${z.desc}</span>
      </div>
      <div class="zone-bpm mono">${Math.round(maxHr * z.min)}–${Math.round(maxHr * z.max)} bpm</div>
    </div>
  `).join('');

  document.getElementById('guide-tips-list').innerHTML = I18N[currentLang].guideTips
    .map((tip) => `<li>${escapeHtml(tip)}</li>`)
    .join('');
}

// History
function saveHistory(r) {
  const entry = {
    id: Date.now(),
    dateIso: new Date().toISOString(),
    nama: r.nama,
    tb: r.tb,
    bb: r.bb,
    imt: r.imt.toFixed(1),
    bf: r.bodyFat,
    statusKey: r.statusKey
  };
  historyData.unshift(entry);
  if (historyData.length > 20) historyData = historyData.slice(0, 20);
  localStorage.setItem('bb_history', JSON.stringify(historyData));
  renderHistory();
  renderTrend();
}

function renderHistory() {
  const d = I18N[currentLang];
  if (historyData.length === 0) {
    btnClearHistory.hidden = true;
    historyList.innerHTML = `<div class="history-empty">${d.emptyHistory}</div>`;
    return;
  }
  btnClearHistory.hidden = false;
  historyList.innerHTML = historyData.map((h) => {
    const name = escapeHtml(h.nama || d.defaultName);
    const dateStr = h.dateIso
      ? new Date(h.dateIso).toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' })
      : '';
    const sm = statusMeta(h.statusKey || 'normal');
    return `
      <div class="history-item">
        <div class="h-info">
          <div class="h-top">
            <span class="h-name">${name}</span>
            <span class="h-date mono">${escapeHtml(dateStr)}</span>
          </div>
          <div class="h-meta mono">${escapeHtml(h.tb)} cm · ${escapeHtml(h.bb)} kg · IMT ${escapeHtml(h.imt)}${h.bf ? ` · BF ${escapeHtml(h.bf)}%` : ''}</div>
        </div>
        <div class="h-right">
          <span class="status-tag ${sm.cls}">${sm.label}</span>
          <button type="button" class="h-del" data-id="${h.id}" aria-label="${d.delLabel}">${ICONS.trash}</button>
        </div>
      </div>
    `;
  }).join('');
}

historyList.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.h-del');
  if (!delBtn) return;
  const id = Number(delBtn.dataset.id);
  historyData = historyData.filter((h) => h.id !== id);
  localStorage.setItem('bb_history', JSON.stringify(historyData));
  renderHistory();
  renderTrend();
});

btnClearHistory.addEventListener('click', () => {
  historyData = [];
  localStorage.removeItem('bb_history');
  renderHistory();
  renderTrend();
});

btnShare.addEventListener('click', async () => {
  if (!lastResult) return;
  const r = lastResult;
  const d = I18N[currentLang];
  const sm = statusMeta(r.statusKey);
  const name = r.nama || d.defaultName;
  const text = `BB Ideal — ${name}\n${r.tb} cm | ${r.bb} kg\nIMT: ${r.imt.toFixed(1)} (${sm.label}) | BF: ${r.bodyFat}%\nBB Ideal: ${r.batasBawah}–${r.batasAtas} kg\nKalori: ${r.targetCal} kcal (P:${r.protein}g C:${r.carbs}g F:${r.fat}g)`;

  if (navigator.share) {
    try { await navigator.share({ title: 'BB Ideal', text }); return; } catch (_) {}
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(d.copied);
  } catch (_) {
    showToast(d.copyFail);
  }
});

btnLang.addEventListener('click', () => {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  applyLang();
});

btnTheme.addEventListener('click', () => {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = validate();
  if (!data) return;

  lastResult = calculate(data);
  lastAge = data.usia;
  localStorage.setItem('bb_last_age', String(lastAge));

  waterState.targetGlasses = lastResult.waterGlasses;
  localStorage.setItem('bb_water', JSON.stringify(waterState));

  if (!goalState) {
    goalState = { startWeight: data.bb, currentWeight: data.bb, targetWeight: null };
  } else {
    if (typeof goalState.startWeight !== 'number') goalState.startWeight = data.bb;
    goalState.currentWeight = data.bb;
  }
  localStorage.setItem('bb_goal', JSON.stringify(goalState));

  layoutGrid.classList.remove('is-empty');
  resultCard.hidden = false;
  render(lastResult);
  saveHistory(lastResult);
  renderGoalTracker();
  renderWaterTracker();
  renderGuide();
});

btnReset.addEventListener('click', () => {
  form.reset();
  clearErrors();
  lastResult = null;
  layoutGrid.classList.add('is-empty');
  resultCard.hidden = true;
  inputs.nama.focus();
});

// Init
applyLang();

// Register Service Worker (Wajib untuk PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
