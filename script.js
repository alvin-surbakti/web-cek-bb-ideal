const form = document.getElementById('calc-form');
const btnReset = document.getElementById('btn-reset');

const inputs = {
  nama: document.getElementById('input-nama'),
  usia: document.getElementById('input-usia'),
  tb: document.getElementById('input-tb'),
  bb: document.getElementById('input-bb')
};

const errors = {
  usia: document.getElementById('err-usia'),
  tb: document.getElementById('err-tb'),
  bb: document.getElementById('err-bb')
};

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
  let ok = true;

  const usia = parseInt(inputs.usia.value, 10);
  const tb = parseFloat(inputs.tb.value);
  const bb = parseFloat(inputs.bb.value);

  if (isNaN(usia) || usia < 5 || usia > 110) {
    errors.usia.textContent = 'Isi usia 5 – 110 tahun.';
    inputs.usia.classList.add('is-invalid');
    ok = false;
  }
  if (isNaN(tb) || tb < 105 || tb > 230) {
    errors.tb.textContent = 'Isi tinggi 105 – 230 cm.';
    inputs.tb.classList.add('is-invalid');
    ok = false;
  }
  if (isNaN(bb) || bb < 15 || bb > 250) {
    errors.bb.textContent = 'Isi berat 15 – 250 kg.';
    inputs.bb.classList.add('is-invalid');
    ok = false;
  }

  if (!ok) return null;

  return {
    nama: inputs.nama.value.trim() || 'Pengguna',
    usia,
    kelamin: getGender(),
    tb,
    bb
  };
}

function calculate({ nama, usia, kelamin, tb, bb }) {
  // Rumus Broca + rentang toleransi +4 kg
  const dasar = tb - 100;
  const broca = kelamin === 'LK' ? dasar - dasar * 0.1 : dasar - dasar * 0.15;
  const batasBawah = Math.ceil(broca);
  const batasAtas = batasBawah + 4;

  // IMT (BMI)
  const tm = tb / 100;
  const imt = bb / (tm * tm);

  let status = 'NORMAL';
  let pillClass = 'is-normal';
  let advice = 'Berat badanmu sudah berada di rentang ideal.';
  let tips = [
    'Pertahankan pola makan seimbang dan porsi yang konsisten.',
    'Tetap aktif bergerak atau olahraga ringan 2–3 kali seminggu.'
  ];

  if (imt < 18.5) {
    const kurang = Number((batasBawah - bb).toFixed(1));
    status = 'KURUS';
    pillClass = 'is-warn';
    advice = kurang > 0
      ? `Perlu naik sekitar ${kurang} kg untuk mencapai rentang ideal (${batasBawah}–${batasAtas} kg).`
      : 'IMT di bawah batas normal (18.5).';
    tips = [
      'Tambah porsi makan secara bertahap dengan makanan padat gizi (protein, karbo kompleks, lemak sehat).',
      'Sisipkan camilan sehat di antara jam makan utama seperti kacang, roti gandum, atau susu.',
      'Latihan beban ringan supaya kenaikan berat badan lebih banyak menjadi massa otot.'
    ];
  } else if (imt > 27) {
    const lebih = Number((bb - batasAtas).toFixed(1));
    status = 'OBESITAS';
    pillClass = 'is-danger';
    advice = lebih > 0
      ? `Perlu turun sekitar ${lebih} kg menuju batas atas ideal (${batasAtas} kg).`
      : 'IMT berada di kategori obesitas (> 27.0).';
    tips = [
      'Kurangi minuman manis, gorengan, dan camilan tinggi kalori secara bertahap.',
      'Mulai dari olahraga ringan yang ramah sendi seperti jalan cepat 20–30 menit per hari.',
      'Perbanyak sayur dan protein agar kenyang lebih lama saat defisit kalori.'
    ];
  } else if (imt > 25) {
    const lebih = Number((bb - batasAtas).toFixed(1));
    status = 'BERLEBIH';
    pillClass = 'is-warn';
    advice = lebih > 0
      ? `Perlu turun sekitar ${lebih} kg menuju batas atas ideal (${batasAtas} kg).`
      : 'IMT berada sedikit di atas batas normal (25.0).';
    tips = [
      'Atur defisit kalori ringan dan kurangi porsi nasi/tepung berlebih.',
      'Ganti minuman manis dengan air putih atau teh tawar.',
      'Rutin jalan kaki atau kardio ringan 3–4 kali seminggu.'
    ];
  } else if (bb > batasAtas) {
    const lebih = Number((bb - batasAtas).toFixed(1));
    advice = `IMT masih normal, tapi ${lebih} kg di atas batas Broca (${batasAtas} kg).`;
    tips = [
      'Tidak perlu diet ketat—cukup jaga porsi makan dan kurangi ngemil malam.',
      'Tambahkan aktivitas fisik rutin untuk menjaga komposisi tubuh tetap ideal.'
    ];
  } else if (bb < batasBawah) {
    const kurang = Number((batasBawah - bb).toFixed(1));
    advice = `IMT masih normal, tapi ${kurang} kg di bawah batas Broca (${batasBawah} kg).`;
    tips = [
      'Pastikan asupan protein dan kalori harian tercukupi dengan baik.',
      'Olahraga ringan dan tidur cukup untuk menjaga kebugaran tubuh.'
    ];
  }

  if (usia < 18) {
    advice += ' (Usia di bawah 18 th: hanya arahan umum.)';
  }

  return {
    nama,
    usia,
    kelamin,
    tb,
    bb,
    batasBawah,
    batasAtas,
    imt,
    status,
    pillClass,
    advice,
    tips
  };
}

function getPointerPercent(imt) {
  if (imt < 18.5) return ((Math.max(14, imt) - 14) / 4.5) * 20;
  if (imt < 25) return 20 + ((imt - 18.5) / 6.5) * 35;
  if (imt < 27) return 55 + ((imt - 25) / 2) * 15;
  return 70 + ((Math.min(35, imt) - 27) / 8) * 30;
}

const layoutGrid = document.getElementById('layout-grid');
const resultCard = document.getElementById('result-card');

function render(r) {
  document.getElementById('res-monogram').textContent = r.nama.charAt(0).toUpperCase();
  document.getElementById('res-name').textContent = r.nama;
  document.getElementById('res-meta').textContent =
    `${r.kelamin === 'LK' ? 'Pria' : 'Wanita'} · ${r.usia} th · ${r.tb} cm · ${r.bb} kg`;

  const badge = document.getElementById('res-badge');
  badge.textContent = r.status;
  badge.className = `status-pill ${r.pillClass}`;

  document.getElementById('res-ideal').textContent = `${r.batasBawah} – ${r.batasAtas} kg`;
  document.getElementById('res-imt').textContent = r.imt.toFixed(1);
  document.getElementById('imt-pointer').style.left = `${getPointerPercent(r.imt).toFixed(1)}%`;

  const adviceBox = document.getElementById('res-advice');
  adviceBox.className = `advice ${r.pillClass}`;
  document.getElementById('res-advice-summary').textContent = r.advice;
  document.getElementById('res-advice-tips').innerHTML = r.tips
    .map((tip) => `<li>${tip}</li>`)
    .join('');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = validate();
  if (!data) return;
  layoutGrid.classList.remove('is-empty');
  resultCard.hidden = false;
  render(calculate(data));
});

btnReset.addEventListener('click', () => {
  form.reset();
  clearErrors();
  layoutGrid.classList.add('is-empty');
  resultCard.hidden = true;
  inputs.nama.focus();
});