import { useEffect, Suspense } from 'react';
import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { About, ProjectDetail, Projects, Resources } from './lazyPages';

import { FloatingSoulBar } from './components/FloatingSoulBar';
import { SoulOverlay } from './components/SoulOverlay';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { LanguageSuggestion } from './components/LanguageSuggestion';
import { stripLanguage } from './i18n';
import { SoulOverlayProvider, useSoulOverlay } from './context/SoulOverlayContext';

const LegacyProjectRedirect = () => {
  const { id } = useParams();
  const { localize } = useLanguage();
  return <Navigate to={localize(`/project/${id || ''}`)} replace />;
};

const LegacyArticleRedirect = () => {
  const { id } = useParams();
  const { localize } = useLanguage();
  return <Navigate to={localize(`/articles/${id || ''}`)} replace />;
};

const AppContent = () => {
  const { isOpen, closeOverlay, initialQuery, overlayId } = useSoulOverlay();
  const location = useLocation();
  const { localize } = useLanguage();
  // Routes are declared once; /es/... renders the same tree, so switching language does not remount it
  const pagePath = stripLanguage(location.pathname);

  // Close drawer if navigating to another page (e.g. project detail)
  useEffect(() => {
    if (isOpen) {
      closeOverlay();
    }
  }, [pagePath]);

  return (
    <>
      <LanguageSuggestion />
      <Header />
      <Suspense fallback={null}>
        <Routes location={{ ...location, pathname: pagePath }}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/soul" element={<Navigate to={localize('/')} replace />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/projects" element={<Projects />} />
          {/* Articles temporarily hidden - redirecting to home */}
          <Route path="/articles" element={<Navigate to={localize('/')} replace />} />
          <Route path="/articles/:id" element={<Navigate to={localize('/')} replace />} />
          <Route path="/project/:id" element={<ProjectDetail />} />

          {/* Legacy language redirects (e.g. /en/project/waykout -> /project/waykout) */}
          <Route path="/:lang/project/:id" element={<LegacyProjectRedirect />} />
          <Route path="/:lang/articles/:id" element={<Navigate to={localize('/')} replace />} />
          <Route path="/:lang/about" element={<Navigate to={localize('/about')} replace />} />
          <Route path="/:lang/soul" element={<Navigate to={localize('/')} replace />} />
          <Route path="/:lang/resources" element={<Navigate to={localize('/resources')} replace />} />
          <Route path="/:lang/projects" element={<Navigate to={localize('/projects')} replace />} />
          <Route path="/:lang/articles" element={<Navigate to={localize('/')} replace />} />
          <Route path="/:lang" element={<Navigate to={localize('/')} replace />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to={localize('/')} replace />} />
        </Routes>
      </Suspense>
      <FloatingSoulBar />

      {/* Soul Right Drawer when queried from any page */}
      <AnimatePresence>
        {isOpen && (
          <SoulOverlay
            key={`soul-drawer-${overlayId}`}
            initialQuery={initialQuery}
            onClose={closeOverlay}
          />
        )}
      </AnimatePresence>
    </>
  );
};

// Needs a router around it: BrowserRouter on the client, StaticRouter when prerendering
function App() {
  return (
    <LanguageProvider>
      <SoulOverlayProvider>
        <AppContent />
      </SoulOverlayProvider>
    </LanguageProvider>
  );
}

export default App;
