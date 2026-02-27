import Header from './Header';
import Footer from './Footer';
import { useApp } from '../../context/AppContext';

export default function Layout({ children }) {
  const { calmMode } = useApp();

  return (
    <div className={`min-h-screen flex flex-col ${calmMode ? 'transition-all duration-700' : ''}`}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
