import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Download, Share2, RotateCcw, Phone, CheckCircle, AlertTriangle, XCircle, BookOpen, ChevronRight, Stethoscope } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PageTransition, { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import UrgencyMeter from '../components/ui/UrgencyMeter';
import Icon from '../components/ui/Icon';
import { SkeletonResult } from '../components/ui/Skeleton';

export default function ResultPage() {
  const navigate = useNavigate();
  const { result, symptoms, isLoading, resetChecker } = useApp();
  const [showLoading, setShowLoading] = useState(true);
  const [checkedActions, setCheckedActions] = useState(new Set());

  useEffect(() => {
    if (!result && !isLoading) {
      navigate('/check');
      return;
    }
    // Show loading skeleton briefly for perceived speed
    const timer = setTimeout(() => setShowLoading(false), 1800);
    return () => clearTimeout(timer);
  }, [result, isLoading, navigate]);

  const toggleAction = (index) => {
    setCheckedActions((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const handleNewCheck = () => {
    resetChecker();
    navigate('/check');
  };

  if (!result) return null;

  if (showLoading) {
    return (
      <PageTransition>
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-hero flex items-center justify-center">
          <div className="max-w-md w-full mx-auto px-4 sm:px-6 py-12">
            {/* Main analyzing animation */}
            <div className="flex flex-col items-center text-center">
              {/* Animated logo + rings */}
              <div className="relative w-28 h-28 mb-8">
                {/* Outer pulsing ring */}
                <motion.div className="absolute inset-0 rounded-full border-2 border-primary-200" animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
                {/* Spinning orbit ring */}
                <motion.div
                  className="absolute inset-1 rounded-full border-[3px] border-transparent"
                  style={{ borderTopColor: '#2B8AE6', borderRightColor: '#43B87A' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
                {/* Second orbit (counter-rotate) */}
                <motion.div
                  className="absolute inset-3 rounded-full border-2 border-transparent"
                  style={{ borderBottomColor: '#43B87A', borderLeftColor: '#2B8AE6' }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
                {/* Center icon container */}
                <div className="absolute inset-5 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}>
                    <Stethoscope size={28} className="text-primary-500" />
                  </motion.div>
                </div>
              </div>

              {/* Title */}
              <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl font-display font-bold text-gray-800 mb-2">
                Menganalisis gejala Anda...
              </motion.h2>

              {/* Symptom count */}
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-sm text-gray-500 mb-8">
                Memproses {symptoms.length} gejala yang dipilih
              </motion.p>

              {/* Animated progress steps */}
              <div className="w-full space-y-3">
                {[
                  { label: 'Mengidentifikasi gejala', delay: 0.3 },
                  { label: 'Mencocokkan pola kondisi', delay: 0.8 },
                  { label: 'Menentukan level urgensi', delay: 1.3 },
                ].map((step, i) => (
                  <motion.div key={step.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: step.delay, duration: 0.4 }} className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-soft">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: step.delay + 0.4, type: 'spring', stiffness: 300 }}>
                      <CheckCircle size={18} className="text-health-500" />
                    </motion.div>
                    <span className="text-sm font-medium text-gray-700">{step.label}</span>
                    <motion.div className="ml-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: step.delay + 0.4 }}>
                      <span className="text-xs text-health-500 font-medium">Selesai</span>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Progress bar at bottom */}
              <div className="w-full mt-6 h-1.5 bg-surface-200 rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #2B8AE6, #43B87A)' }} initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  const urgencyIcons = {
    safe: <CheckCircle size={20} />,
    monitor: <AlertTriangle size={20} />,
    danger: <XCircle size={20} />,
  };

  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-hero">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
            <button onClick={handleNewCheck} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
              <ArrowLeft size={18} />
              <span className="text-sm font-medium">Cek Ulang</span>
            </button>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-white transition-all" title="Bagikan">
                <Share2 size={18} />
              </button>
              <button className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-white transition-all" title="Simpan">
                <Download size={18} />
              </button>
            </div>
          </motion.div>

          {/* Urgency Meter — The Hero */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="mb-8">
            <UrgencyMeter level={result.urgency.level} label={result.urgency.label} />
          </motion.div>

          {/* Emergency CTA if danger */}
          {result.urgency.level === 'danger' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mb-8">
              <Card urgency="danger" className="text-center">
                <p className="text-red-700 font-semibold mb-4">Gejala Anda menunjukkan perlunya evaluasi medis segera.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="tel:119">
                    <Button variant="danger" icon={<Phone size={18} />}>
                      Hubungi 119
                    </Button>
                  </a>
                  <Link to="/emergency">
                    <Button variant="secondary" className="border-red-200 text-red-600 hover:bg-red-50">
                      Info UGD Terdekat
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Possible Conditions */}
          <StaggerContainer className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg font-display font-bold text-gray-800">Kemungkinan Penyebab</h3>
            {result.conditions.map((condition, i) => (
              <StaggerItem key={i}>
                <Card variant="default" hover>
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0">
                      <Icon name={condition.icon} size={24} className="text-primary-500" />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-display font-semibold text-gray-800">{condition.name}</h4>
                      </div>
                      <span className="inline-block px-2 py-0.5 bg-primary-50 text-primary-600 text-xs font-medium rounded-lg mb-2">{condition.likelihood}</span>
                      <p className="text-sm text-gray-500 leading-relaxed">{condition.description}</p>
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Action Checklist */}
          <StaggerContainer className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg font-display font-bold text-gray-800">Langkah yang Disarankan</h3>
            <Card variant="default" padding="p-4">
              <div className="space-y-1">
                {result.actions.map((action, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                    onClick={() => toggleAction(i)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left
                      transition-all duration-200
                      ${checkedActions.has(i) ? 'bg-health-50 text-health-700' : 'hover:bg-surface-50 text-gray-700'}
                    `}
                  >
                    <span
                      className={`
                      w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0
                      transition-all duration-200
                      ${checkedActions.has(i) ? 'bg-health-500 border-health-500 text-white' : 'border-gray-300'}
                    `}
                    >
                      {checkedActions.has(i) && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                    <span className="flex-shrink-0">
                      <Icon name={action.icon} size={18} className="text-gray-500" />
                    </span>
                    <span className={`text-sm font-medium ${checkedActions.has(i) ? 'line-through opacity-60' : ''}`}>{action.text}</span>
                  </motion.button>
                ))}
              </div>
            </Card>
          </StaggerContainer>

          {/* Learn More */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }} className="mb-8">
            <Link to="/education">
              <Card variant="gradient" hover className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BookOpen size={20} className="text-primary-500" />
                  <div>
                    <p className="font-display font-semibold text-gray-800">Pelajari Lebih Lanjut</p>
                    <p className="text-xs text-gray-500">Baca artikel kesehatan terkait gejala Anda</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </Card>
            </Link>
          </motion.div>

          {/* Disclaimer */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="bg-surface-100 rounded-2xl p-4 mb-6">
            <p className="text-xs text-gray-400 leading-relaxed text-center">
              <Stethoscope size={14} className="inline-block mr-1" /> {result.disclaimer}
            </p>
          </motion.div>

          {/* Bottom Actions */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="secondary" icon={<RotateCcw size={18} />} onClick={handleNewCheck}>
              Cek Gejala Baru
            </Button>
            <Link to="/">
              <Button variant="ghost">Kembali ke Beranda</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
