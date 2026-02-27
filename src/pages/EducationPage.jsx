import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, Droplet, Moon, Footprints, Flower2 } from 'lucide-react';
import PageTransition, { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { educationArticles } from '../data/symptoms';

export default function EducationPage() {
  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-hero">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-soft mb-4">
              <BookOpen size={16} className="text-primary-500" />
              <span className="text-sm font-medium text-gray-600">Edukasi Kesehatan</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-4">
              Pelajari & <span className="gradient-text">Pahami</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto px-2">Pengetahuan yang tepat membantu Anda membuat keputusan yang lebih baik untuk kesehatan Anda dan keluarga.</p>
          </motion.div>

          {/* Articles Grid */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {educationArticles.map((article) => (
              <StaggerItem key={article.id}>
                <Card variant="default" hover className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white">
                      <Icon name={article.icon} size={22} />
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-lg">{article.category}</span>
                  </div>
                  <h3 className="font-display font-bold text-gray-800 mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{article.summary}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-surface-100">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock size={12} />
                      {article.readTime}
                    </span>
                    <button className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
                      Baca
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Quick tips section */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 text-center mb-6 sm:mb-8">
              Tips Cepat <span className="gradient-text">Sehari-hari</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: <Droplet size={20} />, title: 'Minum Air', desc: '8 gelas per hari untuk menjaga hidrasi tubuh.' },
                { icon: <Moon size={20} />, title: 'Tidur Cukup', desc: '7-9 jam tidur berkualitas setiap malam.' },
                { icon: <Footprints size={20} />, title: 'Bergerak', desc: '30 menit aktivitas fisik setiap hari.' },
                { icon: <Flower2 size={20} />, title: 'Kelola Stres', desc: 'Luangkan waktu untuk relaksasi dan mindfulness.' },
              ].map((tip) => (
                <Card key={tip.title} variant="gradient" className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-health-400 to-health-600 flex items-center justify-center text-white mb-2">{tip.icon}</div>
                  <h4 className="font-display font-semibold text-gray-800 mb-1">{tip.title}</h4>
                  <p className="text-xs text-gray-500">{tip.desc}</p>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <Link to="/check">
              <Button size="lg" iconRight={<ArrowRight size={18} />}>
                Cek Gejala Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
