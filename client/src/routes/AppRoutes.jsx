import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext.jsx';
import MainLayout from '../layouts/MainLayout.jsx';
import PageSkeleton from '../components/PageSkeleton.jsx';

// Code splitting & lazy loading seluruh komponen route
const HomePage = lazy(() => import('../pages/HomePage.jsx'));
const EdukasiPage = lazy(() => import('../pages/EdukasiPage.jsx'));
const EdukasiDetailPage = lazy(() => import('../pages/EdukasiDetailPage.jsx'));
const PanduanDoaPage = lazy(() => import('../pages/PanduanDoaPage.jsx'));
const KalkulatorPage = lazy(() => import('../pages/KalkulatorPage.jsx'));
const FaqPage = lazy(() => import('../pages/FaqPage.jsx'));
const AboutPage = lazy(() => import('../pages/AboutPage.jsx'));
const LoginPage = lazy(() => import('../pages/LoginPage.jsx'));
const ProfilePage = lazy(() => import('../pages/ProfilePage.jsx'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <MainLayout>
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/edukasi" element={<EdukasiPage />} />
              <Route path="/edukasi/:slug" element={<EdukasiDetailPage />} />
              <Route path="/panduan-doa" element={<PanduanDoaPage />} />
              <Route path="/kalkulator" element={<KalkulatorPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/tentang" element={<AboutPage />} />
              <Route path="/masuk" element={<LoginPage />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </AuthProvider>
    </BrowserRouter>
  );
}
