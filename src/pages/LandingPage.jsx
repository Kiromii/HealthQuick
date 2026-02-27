import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Shield, Clock, Heart, ArrowRight, Search, CheckCircle, Users, TrendingUp, Star, Thermometer, Frown, BedDouble, Stethoscope } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition, { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';

export default function LandingPage() {
  const backRef = useRef(null);
  const frontRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      const sc = window.scrollY || window.pageYOffset;
      if (backRef.current) backRef.current.style.transform = `translateY(${sc * 0.06}px)`;
      if (frontRef.current) frontRef.current.style.transform = `translateY(${sc * 0.12}px)`;
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        {/* Parallax background layers (save image as /public/mainbackground.jpg) */}
        <div ref={backRef} className="parallax-layer layer-back pointer-events-none" />
        <div ref={frontRef} className="parallax-layer layer-front pointer-events-none" />
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-health-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — Copy */}
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-soft mb-6">
                <span className="w-2 h-2 bg-health-400 rounded-full animate-pulse-gentle" />
                <span className="text-sm font-medium text-gray-600">Panduan kesehatan awal dalam 60 detik</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight text-balance">
                Gejala → <span className="gradient-text">Solusi Cepat</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
                Jangan panik. Masukkan gejala Anda, dan dapatkan panduan awal yang tenang, cepat, dan terpercaya — kapan saja, di mana saja.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-3 mt-8">
                <Link to="/check">
                  <Button size="lg" icon={<Search size={20} />} iconRight={<ArrowRight size={18} />}>
                    Cek Gejala Sekarang
                  </Button>
                </Link>
                <Link to="/education">
                  <Button variant="secondary" size="lg">
                    Pelajari Lebih Lanjut
                  </Button>
                </Link>
              </motion.div>

              {/* Trust indicators */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap items-center gap-3 sm:gap-6 mt-8 pt-6 border-t border-surface-200">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                  <Shield size={16} className="text-health-500 flex-shrink-0" />
                  <span>Aman & Privat</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                  <Clock size={16} className="text-primary-500 flex-shrink-0" />
                  <span>Hasil 60 detik</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                  <Heart size={16} className="text-red-400 flex-shrink-0" />
                  <span>Gratis</span>
                </div>
              </motion.div>
            </div>

            {/* Right — Illustration / Demo Card */}
            <motion.div initial={{ opacity: 0, scale: 0.95, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="hidden lg:block">
              <div className="relative">
                {/* Floating cards preview */}
                <div className="bg-white rounded-3xl shadow-elevated p-6 transform rotate-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white">
                      <Search size={20} />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-gray-800">Cek Gejala</p>
                      <p className="text-xs text-gray-400">Langkah 1 dari 3</p>
                    </div>
                  </div>

                  {/* Mock symptom tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium inline-flex items-center gap-1">
                      <Thermometer size={12} /> Demam
                    </span>
                    <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium inline-flex items-center gap-1">
                      <Frown size={12} /> Sakit kepala
                    </span>
                    <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium inline-flex items-center gap-1">
                      <BedDouble size={12} /> Lemas
                    </span>
                  </div>

                  <div className="h-2 bg-gradient-primary rounded-full w-1/3" />
                </div>

                {/* Floating result preview */}
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-20 -left-4 bg-white rounded-2xl shadow-card p-4 w-56">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-3 h-3 bg-emerald-400 rounded-full" />
                    <span className="text-sm font-semibold text-emerald-600">Perawatan Mandiri</span>
                  </div>
                  <p className="text-xs text-gray-500">Gejala Anda kemungkinan ringan. Istirahat cukup.</p>
                </motion.div>

                <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-card p-3">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-primary-500" />
                    <span className="text-xs font-semibold text-gray-700">60 detik</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Cara Kerja <span className="gradient-text">HealthQuick</span>
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">Tiga langkah sederhana untuk mendapatkan panduan kesehatan awal yang terpercaya.</p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: <Search size={24} />,
                title: 'Masukkan Gejala',
                description: 'Ketik atau pilih gejala Anda dari daftar. Gunakan body map untuk memilih area tubuh.',
                color: 'from-primary-400 to-primary-600',
              },
              {
                step: '02',
                icon: <Users size={24} />,
                title: 'Info Singkat',
                description: 'Masukkan usia dan riwayat medis singkat untuk hasil yang lebih personal.',
                color: 'from-primary-500 to-health-500',
              },
              {
                step: '03',
                icon: <CheckCircle size={24} />,
                title: 'Dapatkan Panduan',
                description: 'Lihat level urgensi, kemungkinan penyebab, dan langkah-langkah yang bisa dilakukan.',
                color: 'from-health-400 to-health-600',
              },
            ].map((item) => (
              <StaggerItem key={item.step}>
                <Card variant="gradient" hover className="h-full">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-4`}>{item.icon}</div>
                  <div className="text-xs font-bold text-primary-400 mb-2">LANGKAH {item.step}</div>
                  <h3 className="font-display font-bold text-lg text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 sm:py-16 lg:py-24 bg-surface-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Mengapa <span className="gradient-text">HealthQuick</span>?
            </h2>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Zap size={20} />, title: 'Cepat', description: 'Hasil dalam 60 detik, bukan 60 menit googling.' },
              { icon: <Shield size={20} />, title: 'Terpercaya', description: 'Berbasis panduan medis umum, bukan klaim sensasional.' },
              { icon: <Heart size={20} />, title: 'Menenangkan', description: 'Desain yang tenang, bahasa yang ramah, tanpa panik.' },
              { icon: <TrendingUp size={20} />, title: 'Jelas', description: 'Indikator urgensi warna-warni yang mudah dipahami.' },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <Card variant="default" hover className="text-center h-full">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white mb-3">{item.icon}</div>
                  <h3 className="font-display font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Urgency Preview */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Level Urgensi yang <span className="gradient-text">Jelas</span>
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">Setiap hasil dilengkapi indikator urgensi berwarna agar Anda tahu langkah selanjutnya.</p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                level: 'safe',
                icon: 'safe',
                title: 'Perawatan Mandiri',
                description: 'Istirahat di rumah sudah cukup. Pantau gejala dan jaga kesehatan.',
                color: 'border-emerald-200 bg-emerald-50',
                textColor: 'text-emerald-700',
                dotColor: '#10B981',
              },
              {
                level: 'monitor',
                icon: 'monitor',
                title: 'Perlu Dipantau',
                description: 'Gejala perlu diawasi. Hubungi dokter jika memburuk dalam 24–48 jam.',
                color: 'border-amber-200 bg-amber-50',
                textColor: 'text-amber-700',
                dotColor: '#F59E0B',
              },
              {
                level: 'danger',
                icon: 'danger',
                title: 'Segera ke Dokter',
                description: 'Kondisi yang memerlukan evaluasi medis. Jangan tunda kunjungan ke dokter.',
                color: 'border-red-200 bg-red-50',
                textColor: 'text-red-700',
                dotColor: '#EF4444',
              },
            ].map((item) => (
              <StaggerItem key={item.level}>
                <div className={`rounded-2xl border-2 ${item.color} p-6 h-full`}>
                  <div className="flex justify-center mb-3">
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      <circle cx="20" cy="20" r="18" fill={item.dotColor} opacity="0.2" />
                      <circle cx="20" cy="20" r="10" fill={item.dotColor} />
                    </svg>
                  </div>
                  <h3 className={`font-display font-bold text-lg mb-2 ${item.textColor}`}>{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-primary rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden">
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Merasa tidak enak badan?</h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">Jangan biarkan kecemasan membuat Anda overthinking. Dapatkan panduan awal sekarang — gratis dan cepat.</p>
              <Link to="/check">
                <Button variant="secondary" size="xl" className="bg-white text-primary-600 hover:bg-white/90 border-0" iconRight={<ArrowRight size={20} />}>
                  Mulai Cek Gejala
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-surface-100 rounded-2xl p-6 text-center">
            <p className="text-xs text-gray-400 leading-relaxed">
              <Stethoscope size={14} className="inline-block mr-1 text-gray-400" />
              <strong>Disclaimer:</strong> HealthQuick bukan pengganti diagnosis atau saran medis profesional. Informasi yang diberikan bersifat panduan awal. Selalu konsultasikan dengan dokter atau tenaga kesehatan profesional untuk
              diagnosis dan pengobatan yang tepat. Dalam kondisi darurat, segera hubungi 119 atau kunjungi UGD terdekat.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
