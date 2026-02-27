import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Zap, MapPin, User, FileText, Search, PersonStanding, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { analyzeSymptoms } from '../data/symptoms';
import PageTransition from '../components/ui/PageTransition';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SymptomSearch from '../components/features/SymptomSearch';
import BodyMap from '../components/features/BodyMap';
import AgeInput from '../components/features/AgeInput';
import MedicalHistory from '../components/features/MedicalHistory';

const TOTAL_STEPS = 3;
const INPUT_MODES = [
  { id: 'search', label: 'Cari Gejala', icon: <Search size={16} /> },
  { id: 'bodymap', label: 'Body Map', icon: <PersonStanding size={16} /> },
];

export default function SymptomCheckerPage() {
  const navigate = useNavigate();
  const { currentStep, symptoms, age, ageGroup, medicalHistory, addSymptom, removeSymptom, setStep, setAge, setAgeGroup, setMedicalHistory, setResult, setLoading } = useApp();

  const [inputMode, setInputMode] = useState('search');

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return symptoms.length > 0;
      case 1:
        return age && ageGroup;
      case 2:
        return medicalHistory.length > 0;
      default:
        return false;
    }
  };

  const handleNext = useCallback(() => {
    if (currentStep < TOTAL_STEPS - 1) {
      setStep(currentStep + 1);
    } else {
      // Analyze & navigate to results
      setLoading(true);
      // Simulate processing delay for UX impact
      setTimeout(() => {
        const result = analyzeSymptoms(symptoms, parseInt(age), medicalHistory);
        setResult(result);
        navigate('/result');
      }, 1500);
    }
  }, [currentStep, symptoms, age, medicalHistory, setStep, setLoading, setResult, navigate]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setStep(currentStep - 1);
    } else {
      navigate('/');
    }
  }, [currentStep, setStep, navigate]);

  const stepConfig = [
    {
      title: 'Apa yang Anda rasakan?',
      subtitle: 'Pilih gejala yang sedang Anda alami',
      icon: <Zap size={20} />,
    },
    {
      title: 'Tentang Anda',
      subtitle: 'Informasi dasar untuk hasil yang lebih akurat',
      icon: <User size={20} />,
    },
    {
      title: 'Riwayat Kesehatan',
      subtitle: 'Apakah ada kondisi medis yang relevan?',
      icon: <FileText size={20} />,
    },
  ];

  const current = stepConfig[currentStep];

  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-hero">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          {/* Progress */}
          <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} className="mb-8" />

          {/* Step Header */}
          <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }} className="mb-4 sm:mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white flex-shrink-0">{current.icon}</div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-display font-bold text-gray-900 truncate">{current.title}</h1>
                <p className="text-xs sm:text-sm text-gray-500 truncate">{current.subtitle}</p>
              </div>
            </div>
          </motion.div>

          {/* Step Content */}
          <Card variant="elevated" className="mb-4 sm:mb-6" padding="p-4 sm:p-6 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={currentStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {currentStep === 0 && (
                  <div>
                    {/* Input mode switcher */}
                    <div className="flex gap-2 mb-6">
                      {INPUT_MODES.map((mode) => (
                        <button
                          key={mode.id}
                          onClick={() => setInputMode(mode.id)}
                          className={`
                            flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                            transition-all duration-200
                            ${inputMode === mode.id ? 'bg-primary-50 text-primary-600 border-2 border-primary-200' : 'text-gray-500 border-2 border-transparent hover:bg-surface-50'}
                          `}
                        >
                          <span>{mode.icon}</span>
                          <span>{mode.label}</span>
                        </button>
                      ))}
                    </div>

                    {inputMode === 'search' ? <SymptomSearch selectedSymptoms={symptoms} onAdd={addSymptom} onRemove={removeSymptom} /> : <BodyMap selectedSymptoms={symptoms} onAdd={addSymptom} onRemove={removeSymptom} />}
                  </div>
                )}

                {currentStep === 1 && <AgeInput age={age} ageGroup={ageGroup} onAgeChange={setAge} onAgeGroupChange={setAgeGroup} />}

                {currentStep === 2 && <MedicalHistory selected={medicalHistory} onChange={setMedicalHistory} />}
              </motion.div>
            </AnimatePresence>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            <Button variant="ghost" onClick={handleBack} icon={<ArrowLeft size={18} />}>
              {currentStep === 0 ? 'Kembali' : 'Sebelumnya'}
            </Button>

            <div className="flex items-center gap-3">
              {/* Quick mode indicator */}
              {symptoms.length > 0 && currentStep === 0 && <span className="text-xs text-gray-400 hidden sm:block">{symptoms.length} gejala dipilih</span>}

              <Button onClick={handleNext} disabled={!canProceed()} iconRight={currentStep === TOTAL_STEPS - 1 ? <Zap size={18} /> : <ArrowRight size={18} />} loading={currentStep === TOTAL_STEPS - 1 && false}>
                {currentStep === TOTAL_STEPS - 1 ? 'Analisis Sekarang' : 'Lanjutkan'}
              </Button>
            </div>
          </div>

          {/* Reassurance message */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-center text-xs text-gray-400 mt-8">
            <ShieldCheck size={14} className="inline-block mr-1 text-primary-400" /> Data Anda tidak disimpan di server. Semua analisis berjalan di browser Anda.
          </motion.p>
        </div>
      </div>
    </PageTransition>
  );
}
