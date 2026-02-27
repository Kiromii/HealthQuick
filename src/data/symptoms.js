// ============================================
// HealthQuick — Symptom & Condition Data
// This is a simulation dataset for UI/UX demo.
// NOT a real medical database.
// ============================================

export const symptomCategories = [
  { id: 'head', label: 'Kepala & Wajah', icon: 'brain' },
  { id: 'throat', label: 'Tenggorokan & Mulut', icon: 'activity' },
  { id: 'chest', label: 'Dada & Pernapasan', icon: 'heart-pulse' },
  { id: 'stomach', label: 'Perut & Pencernaan', icon: 'stethoscope' },
  { id: 'skin', label: 'Kulit', icon: 'bandage' },
  { id: 'general', label: 'Umum & Seluruh Tubuh', icon: 'thermometer' },
  { id: 'muscle', label: 'Otot & Sendi', icon: 'dumbbell' },
];

export const symptoms = [
  // Head
  { id: 'headache', label: 'Sakit kepala', category: 'head', severity: 1 },
  { id: 'dizziness', label: 'Pusing / vertigo', category: 'head', severity: 2 },
  { id: 'migraine', label: 'Migrain berat', category: 'head', severity: 2 },
  { id: 'blurred-vision', label: 'Penglihatan kabur', category: 'head', severity: 3 },

  // Throat
  { id: 'sore-throat', label: 'Sakit tenggorokan', category: 'throat', severity: 1 },
  { id: 'cough', label: 'Batuk', category: 'throat', severity: 1 },
  { id: 'cough-blood', label: 'Batuk berdarah', category: 'throat', severity: 3 },
  { id: 'difficulty-swallowing', label: 'Susah menelan', category: 'throat', severity: 2 },

  // Chest
  { id: 'chest-pain', label: 'Nyeri dada', category: 'chest', severity: 3 },
  { id: 'shortness-breath', label: 'Sesak napas', category: 'chest', severity: 3 },
  { id: 'mild-cough', label: 'Batuk ringan', category: 'chest', severity: 1 },
  { id: 'wheezing', label: 'Napas berbunyi', category: 'chest', severity: 2 },

  // Stomach
  { id: 'nausea', label: 'Mual', category: 'stomach', severity: 1 },
  { id: 'vomiting', label: 'Muntah', category: 'stomach', severity: 2 },
  { id: 'diarrhea', label: 'Diare', category: 'stomach', severity: 1 },
  { id: 'stomach-pain', label: 'Sakit perut', category: 'stomach', severity: 2 },
  { id: 'bloating', label: 'Kembung', category: 'stomach', severity: 1 },
  { id: 'bloody-stool', label: 'BAB berdarah', category: 'stomach', severity: 3 },

  // Skin
  { id: 'rash', label: 'Ruam kulit', category: 'skin', severity: 1 },
  { id: 'itching', label: 'Gatal-gatal', category: 'skin', severity: 1 },
  { id: 'swelling', label: 'Bengkak', category: 'skin', severity: 2 },
  { id: 'bruising', label: 'Memar tanpa sebab', category: 'skin', severity: 2 },

  // General
  { id: 'fever', label: 'Demam', category: 'general', severity: 2 },
  { id: 'mild-fever', label: 'Demam ringan', category: 'general', severity: 1 },
  { id: 'high-fever', label: 'Demam tinggi (>39°C)', category: 'general', severity: 3 },
  { id: 'fatigue', label: 'Lemas / kelelahan', category: 'general', severity: 1 },
  { id: 'chills', label: 'Menggigil', category: 'general', severity: 2 },
  { id: 'weight-loss', label: 'Penurunan berat badan', category: 'general', severity: 2 },

  // Muscle
  { id: 'body-aches', label: 'Pegal-pegal', category: 'muscle', severity: 1 },
  { id: 'joint-pain', label: 'Nyeri sendi', category: 'muscle', severity: 2 },
  { id: 'back-pain', label: 'Sakit punggung', category: 'muscle', severity: 1 },
  { id: 'muscle-weakness', label: 'Otot lemah', category: 'muscle', severity: 2 },
];

export const medicalHistoryOptions = [
  { id: 'none', label: 'Tidak ada riwayat khusus' },
  { id: 'diabetes', label: 'Diabetes' },
  { id: 'hypertension', label: 'Hipertensi / Tekanan darah tinggi' },
  { id: 'asthma', label: 'Asma' },
  { id: 'heart', label: 'Penyakit jantung' },
  { id: 'allergy', label: 'Alergi obat / makanan' },
  { id: 'pregnant', label: 'Sedang hamil' },
  { id: 'autoimmune', label: 'Penyakit autoimun' },
];

export const ageGroups = [
  { id: 'child', label: 'Anak (0–12)', range: [0, 12] },
  { id: 'teen', label: 'Remaja (13–17)', range: [13, 17] },
  { id: 'young-adult', label: 'Dewasa Muda (18–35)', range: [18, 35] },
  { id: 'adult', label: 'Dewasa (36–55)', range: [36, 55] },
  { id: 'senior', label: 'Lansia (56+)', range: [56, 120] },
];

// Simulated condition matching engine (for UI demo purposes)
export function analyzeSymptoms(selectedSymptoms, age, medHistory) {
  const maxSeverity = Math.max(...selectedSymptoms.map((s) => s.severity));
  const avgSeverity = selectedSymptoms.reduce((a, s) => a + s.severity, 0) / selectedSymptoms.length;
  const hasHighRisk = medHistory.some((h) => ['heart', 'diabetes', 'pregnant'].includes(h));
  const isVulnerable = age < 5 || age > 65;

  let urgencyLevel, urgencyLabel, urgencyColor, urgencyBg;

  if (maxSeverity >= 3 || (avgSeverity > 2 && hasHighRisk)) {
    urgencyLevel = 'danger';
    urgencyLabel = 'Segera ke Dokter';
    urgencyColor = 'text-red-600';
    urgencyBg = 'bg-red-50 border-red-200';
  } else if (avgSeverity >= 1.5 || hasHighRisk || isVulnerable) {
    urgencyLevel = 'monitor';
    urgencyLabel = 'Perlu Dipantau';
    urgencyColor = 'text-amber-600';
    urgencyBg = 'bg-amber-50 border-amber-200';
  } else {
    urgencyLevel = 'safe';
    urgencyLabel = 'Perawatan Mandiri';
    urgencyColor = 'text-emerald-600';
    urgencyBg = 'bg-emerald-50 border-emerald-200';
  }

  // Build possible conditions
  const conditions = buildConditions(selectedSymptoms, urgencyLevel);
  const actions = buildActions(urgencyLevel, selectedSymptoms);

  return {
    urgency: {
      level: urgencyLevel,
      label: urgencyLabel,
      color: urgencyColor,
      bg: urgencyBg,
    },
    conditions,
    actions,
    disclaimer: 'HealthQuick bukan pengganti diagnosis dokter. Hasil ini hanya panduan awal untuk membantu keputusan Anda.',
    timestamp: new Date().toISOString(),
  };
}

function buildConditions(selectedSymptoms, urgencyLevel) {
  const symptomIds = selectedSymptoms.map((s) => s.id);
  const conditions = [];

  // Simple pattern matching for demo
  if (symptomIds.includes('headache') && symptomIds.includes('fever')) {
    conditions.push({
      name: 'Flu / Influenza',
      likelihood: 'Kemungkinan tinggi',
      description: 'Gejala umum flu termasuk demam, sakit kepala, dan pegal-pegal.',
      icon: 'thermometer-sun',
    });
  }
  if (symptomIds.includes('sore-throat') && symptomIds.includes('cough')) {
    conditions.push({
      name: 'Infeksi Saluran Pernapasan Atas (ISPA)',
      likelihood: 'Kemungkinan tinggi',
      description: 'Batuk dan sakit tenggorokan sering disebabkan oleh infeksi virus ringan.',
      icon: 'lungs',
    });
  }
  if (symptomIds.includes('nausea') && symptomIds.includes('diarrhea')) {
    conditions.push({
      name: 'Gangguan Pencernaan',
      likelihood: 'Kemungkinan sedang',
      description: 'Mual dan diare bisa disebabkan oleh makanan yang tidak cocok atau infeksi ringan.',
      icon: 'stomach',
    });
  }
  if (symptomIds.includes('chest-pain') || symptomIds.includes('shortness-breath')) {
    conditions.push({
      name: 'Gangguan Kardiopulmoner',
      likelihood: 'Perlu evaluasi medis',
      description: 'Nyeri dada dan sesak napas memerlukan pemeriksaan lebih lanjut oleh dokter.',
      icon: 'heart-crack',
    });
  }
  if (symptomIds.includes('rash') || symptomIds.includes('itching')) {
    conditions.push({
      name: 'Reaksi Alergi / Dermatitis',
      likelihood: 'Kemungkinan sedang',
      description: 'Ruam dan gatal bisa merupakan reaksi alergi terhadap makanan, obat, atau lingkungan.',
      icon: 'skin',
    });
  }
  if (symptomIds.includes('body-aches') && symptomIds.includes('fatigue')) {
    conditions.push({
      name: 'Kelelahan / Overwork',
      likelihood: 'Kemungkinan tinggi',
      description: 'Pegal-pegal dan lemas sering disebabkan kurang istirahat atau aktivitas berlebihan.',
      icon: 'sleep',
    });
  }

  // Fallback
  if (conditions.length === 0) {
    conditions.push({
      name: 'Gejala Umum Ringan',
      likelihood: 'Kemungkinan ringan',
      description: 'Gejala yang Anda masukkan kemungkinan bersifat ringan. Tetap pantau dan istirahat yang cukup.',
      icon: 'leaf',
    });
  }

  return conditions;
}

function buildActions(urgencyLevel, selectedSymptoms) {
  const base = [
    { text: 'Istirahat yang cukup', icon: 'bed', done: false },
    { text: 'Minum air putih yang banyak', icon: 'droplet', done: false },
  ];

  if (urgencyLevel === 'safe') {
    return [
      ...base,
      { text: 'Makan makanan bergizi seimbang', icon: 'utensils', done: false },
      { text: 'Pantau gejala selama 1–2 hari', icon: 'clipboard', done: false },
      { text: 'Minum obat pereda jika diperlukan', icon: 'pill', done: false },
    ];
  }

  if (urgencyLevel === 'monitor') {
    return [
      ...base,
      { text: 'Catat perkembangan gejala', icon: 'pen-line', done: false },
      { text: 'Hubungi dokter jika gejala memburuk', icon: 'phone', done: false },
      { text: 'Hindari aktivitas berat', icon: 'ban', done: false },
      { text: 'Pertimbangkan konsultasi online', icon: 'monitor', done: false },
    ];
  }

  // danger
  return [
    { text: 'Segera kunjungi UGD atau klinik terdekat', icon: 'cross', done: false },
    { text: 'Hubungi 119 jika kondisi darurat', icon: 'phone', done: false },
    { text: 'Jangan menunda — cari bantuan medis', icon: 'alert-triangle', done: false },
    { text: 'Siapkan informasi gejala untuk dokter', icon: 'clipboard', done: false },
  ];
}

// Symptom search engine
export function searchSymptoms(query) {
  if (!query || query.length < 2) return [];
  const lower = query.toLowerCase();
  return symptoms.filter((s) => s.label.toLowerCase().includes(lower)).slice(0, 8);
}

// Body map regions for the visual selector
export const bodyMapRegions = [
  { id: 'head-region', label: 'Kepala', categories: ['head'], position: { top: '5%', left: '50%' } },
  { id: 'throat-region', label: 'Tenggorokan', categories: ['throat'], position: { top: '20%', left: '50%' } },
  { id: 'chest-region', label: 'Dada', categories: ['chest'], position: { top: '32%', left: '50%' } },
  { id: 'stomach-region', label: 'Perut', categories: ['stomach'], position: { top: '48%', left: '50%' } },
  { id: 'arm-region', label: 'Lengan', categories: ['muscle'], position: { top: '40%', left: '20%' } },
  { id: 'leg-region', label: 'Kaki', categories: ['muscle'], position: { top: '72%', left: '50%' } },
  { id: 'skin-region', label: 'Kulit', categories: ['skin'], position: { top: '40%', left: '80%' } },
];

export const educationArticles = [
  {
    id: 'when-to-er',
    title: 'Kapan Harus ke UGD?',
    summary: 'Kenali tanda-tanda darurat yang memerlukan penanganan medis segera.',
    category: 'Darurat',
    icon: 'siren',
    readTime: '3 menit',
  },
  {
    id: 'flu-vs-cold',
    title: 'Flu vs Pilek: Apa Bedanya?',
    summary: 'Pelajari perbedaan antara flu dan pilek biasa untuk penanganan yang tepat.',
    category: 'Edukasi',
    icon: 'thermometer',
    readTime: '4 menit',
  },
  {
    id: 'first-aid-basics',
    title: 'P3K Dasar di Rumah',
    summary: 'Langkah pertolongan pertama yang bisa dilakukan di rumah.',
    category: 'Panduan',
    icon: 'bandage',
    readTime: '5 menit',
  },
  {
    id: 'child-fever',
    title: 'Demam pada Anak: Panduan Orang Tua',
    summary: 'Cara menangani demam anak dengan tenang dan tepat.',
    category: 'Anak',
    icon: 'baby',
    readTime: '4 menit',
  },
  {
    id: 'mental-health',
    title: 'Kesehatan Mental & Gejala Fisik',
    summary: 'Bagaimana stres dan kecemasan bisa memunculkan gejala fisik.',
    category: 'Mental',
    icon: 'brain',
    readTime: '5 menit',
  },
  {
    id: 'elderly-care',
    title: 'Merawat Lansia: Gejala yang Perlu Diwaspadai',
    summary: 'Panduan mengenali tanda bahaya pada lansia.',
    category: 'Lansia',
    icon: 'user-round',
    readTime: '4 menit',
  },
];
