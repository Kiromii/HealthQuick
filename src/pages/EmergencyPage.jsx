import { motion } from 'framer-motion';
import { Phone, MapPin, AlertTriangle, ArrowLeft, ExternalLink, Heart, Wind, Skull, Droplet, Zap, Brain, Flame, Ambulance, Shield, Truck, HandHeart, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition, { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function EmergencyPage() {
  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-4rem)] bg-red-50/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          {/* Back */}
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-8 transition-colors">
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Kembali</span>
          </Link>

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-red-100 rounded-2xl mb-4">
              <AlertTriangle size={28} className="sm:hidden text-red-500" />
              <AlertTriangle size={32} className="hidden sm:block text-red-500" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-3">
              Informasi <span className="text-red-500">Darurat</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto px-2">Jika Anda atau seseorang di sekitar Anda mengalami kondisi darurat medis, segera hubungi layanan darurat.</p>
          </motion.div>

          {/* Emergency Call */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="mb-8">
            <Card urgency="danger" className="text-center">
              <Phone size={32} className="text-red-500 mx-auto mb-3" />
              <h2 className="text-2xl font-display font-bold text-red-700 mb-2">Hubungi 119</h2>
              <p className="text-red-600 text-sm mb-4">Layanan Darurat Medis Indonesia — 24 Jam</p>
              <a href="tel:119">
                <Button variant="danger" size="lg" icon={<Phone size={20} />}>
                  Telepon 119 Sekarang
                </Button>
              </a>
            </Card>
          </motion.div>

          {/* When to call emergency */}
          <StaggerContainer className="space-y-4 mb-10">
            <h3 className="text-lg font-display font-bold text-gray-800">Kapan Harus Menghubungi Darurat?</h3>
            {[
              { symptom: 'Nyeri dada atau tekanan berat di dada', icon: <Heart size={18} className="text-red-400" /> },
              { symptom: 'Sesak napas parah atau kesulitan bernapas', icon: <Wind size={18} className="text-red-400" /> },
              { symptom: 'Kehilangan kesadaran atau pingsan', icon: <Skull size={18} className="text-red-400" /> },
              { symptom: 'Pendarahan yang tidak berhenti', icon: <Droplet size={18} className="text-red-400" /> },
              { symptom: 'Kejang-kejang', icon: <Zap size={18} className="text-red-400" /> },
              { symptom: 'Kelemahan mendadak pada wajah, lengan, atau kaki', icon: <Brain size={18} className="text-red-400" /> },
              { symptom: 'Reaksi alergi parah (anafilaksis)', icon: <AlertTriangle size={18} className="text-red-400" /> },
              { symptom: 'Luka bakar parah atau cedera serius', icon: <Flame size={18} className="text-red-400" /> },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-red-100">
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{item.symptom}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Other emergency contacts */}
          <div className="space-y-4 mb-10">
            <h3 className="text-lg font-display font-bold text-gray-800">Kontak Darurat Lainnya</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Ambulans / Darurat Medis', number: '119', icon: <Ambulance size={24} className="text-red-500" /> },
                { name: 'Polisi', number: '110', icon: <Shield size={24} className="text-blue-500" /> },
                { name: 'Pemadam Kebakaran', number: '113', icon: <Truck size={24} className="text-orange-500" /> },
                { name: 'Into The Light (Mental Health)', number: '119 ext. 8', icon: <HandHeart size={24} className="text-primary-500" /> },
              ].map((contact) => (
                <Card key={contact.number} variant="default" className="flex items-center gap-4">
                  <span className="flex-shrink-0">{contact.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-700">{contact.name}</p>
                    <p className="text-xs text-gray-500">{contact.number}</p>
                  </div>
                  <a href={`tel:${contact.number.replace(/\s/g, '')}`}>
                    <Button variant="ghost" size="sm" icon={<Phone size={14} />}>
                      Telepon
                    </Button>
                  </a>
                </Card>
              ))}
            </div>
          </div>

          {/* First aid tips */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <Card variant="gradient">
              <h3 className="font-display font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Lightbulb size={18} className="text-amber-500" /> Saat Menunggu Bantuan
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-health-500 mt-0.5">•</span>
                  Tetap tenang dan jangan panik
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-health-500 mt-0.5">•</span>
                  Pastikan keselamatan Anda sendiri terlebih dahulu
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-health-500 mt-0.5">•</span>
                  Jangan memindahkan korban kecuali dalam bahaya langsung
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-health-500 mt-0.5">•</span>
                  Siapkan informasi: lokasi, kondisi korban, apa yang terjadi
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-health-500 mt-0.5">•</span>
                  Tetap di telepon dengan operator sampai bantuan tiba
                </li>
              </ul>
            </Card>
          </motion.div>

          {/* Back to home */}
          <div className="text-center mt-10">
            <Link to="/">
              <Button variant="secondary" icon={<ArrowLeft size={18} />}>
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
