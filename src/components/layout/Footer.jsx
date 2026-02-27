import Logo from '../ui/Logo';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-surface-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Logo size="md" className="mb-4" />
            <p className="text-gray-500 text-sm max-w-md leading-relaxed">
              HealthQuick membantu Anda mendapatkan panduan kesehatan awal dengan cepat dan tenang. Kami bukan pengganti dokter — kami membantu Anda mengambil langkah pertama yang tepat.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-gray-800 mb-3">Navigasi</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="/check" className="hover:text-primary-600 transition-colors">
                  Cek Gejala
                </a>
              </li>
              <li>
                <a href="/education" className="hover:text-primary-600 transition-colors">
                  Edukasi Kesehatan
                </a>
              </li>
              <li>
                <a href="/emergency" className="hover:text-primary-600 transition-colors">
                  Informasi Darurat
                </a>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="font-display font-semibold text-gray-800 mb-3">Penting</h4>
            <p className="text-xs text-gray-400 leading-relaxed">HealthQuick tidak memberikan diagnosis medis. Selalu konsultasikan dengan tenaga kesehatan profesional untuk penanganan yang tepat.</p>
          </div>
        </div>

        <div className="border-t border-surface-200 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © 2026 HealthQuick. Dibuat dengan <Heart size={12} className="inline text-red-400" fill="currentColor" /> untuk kesehatan Indonesia.
          </p>
          <p className="text-xs text-gray-400">UI/UX Design Competition Entry — Unika</p>
        </div>
      </div>
    </footer>
  );
}
