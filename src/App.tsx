import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CallModalProvider } from './context/CallModalContext';
import { LanguageProvider } from './context/LanguageContext';
import { CallPickerModal } from './components/layout/CallPickerModal';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const BlogListPage = lazy(() =>
  import('./pages/BlogListPage').then((m) => ({ default: m.BlogListPage }))
);
const BlogDetailPage = lazy(() =>
  import('./pages/BlogDetailPage').then((m) => ({ default: m.BlogDetailPage }))
);
const SmartCardPage = lazy(() =>
  import('./pages/SmartCardPage').then((m) => ({ default: m.SmartCardPage }))
);
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isCardRoute = pathname === '/card';
  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      {!isCardRoute && <Header />}

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm font-semibold text-maroon">
              લોડ થઈ રહ્યું છે...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
            <Route path="/card" element={<SmartCardPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      {!isCardRoute && <Footer />}
      {!isCardRoute && !isAdminRoute && <MobileBottomBar />}
      <CallPickerModal />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CallModalProvider>
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </CallModalProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
