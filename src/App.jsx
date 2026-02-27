import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import SymptomCheckerPage from './pages/SymptomCheckerPage';
import ResultPage from './pages/ResultPage';
import EducationPage from './pages/EducationPage';
import EmergencyPage from './pages/EmergencyPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/check" element={<SymptomCheckerPage />} />
              <Route path="/result" element={<ResultPage />} />
              <Route path="/education" element={<EducationPage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </AppProvider>
    </BrowserRouter>
  );
}
