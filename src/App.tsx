import { lazy, useEffect, Suspense } from 'react';
import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { About, Magma, MagmaCheckbox, MagmaComponent, MagmaSelect, MagmaSlider, MagmaSwitch, MagmaInput, MagmaToast, MagmaButton, MagmaCalendar, MagmaSpinner, MagmaProgress, MagmaDialog, MagmaDrawer, MagmaStepper, MagmaTable, MagmaTabs, MagmaTooltip, MagmaAnimatedIcons, MagmaFileUpload, MagmaRating, MagmaCommandPalette, MagmaPagination, MagmaAvatar, MagmaActivity, Showcase, ProjectDetail, Projects, CellaMedical } from './lazyPages';

import { SoulButton } from './components/SoulButton';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { LanguageSuggestion } from './components/LanguageSuggestion';
import { stripLanguage } from './i18n';
import { SoulOverlayProvider, useSoulOverlay } from './context/SoulOverlayContext';

// Apart from the page, which does not wait for it: it is fetched once the page is up
const loadSoul = () => import('./components/SoulOverlay');
const SoulOverlay = lazy(() => loadSoul().then((m) => ({ default: m.SoulOverlay })));

const LegacyProjectRedirect = () => {
  const { id } = useParams();
  const { localize } = useLanguage();
  return <Navigate to={localize(`/project/${id || ''}`)} replace />;
};

const AppContent = () => {
  const { isOpen, closeOverlay } = useSoulOverlay();
  const location = useLocation();
  const { localize } = useLanguage();
  // Routes are declared once; /es/... renders the same tree, so switching language does not remount it
  const pagePath = stripLanguage(location.pathname);
  // The recording showcase is a bare stage: no header.
  const isShowcase = pagePath === '/showcase' || pagePath.startsWith('/showcase/');

  useEffect(() => {
    const timer = setTimeout(() => void loadSoul().catch(() => {}), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Close drawer if navigating to another page (e.g. project detail)
  useEffect(() => {
    if (isOpen) {
      closeOverlay();
    }
    // Intentionally runs only on route change; isOpen/closeOverlay are read at that moment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagePath]);

  return (
    <>
      {!isShowcase && <LanguageSuggestion />}
      {!isShowcase && <Header />}
      <Suspense fallback={null}>
        <Routes location={{ ...location, pathname: pagePath }}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/soul" element={<Navigate to={localize('/')} replace />} />
          {/* Work and Resources now live in Projects */}
          <Route path="/work" element={<Navigate to={localize('/projects')} replace />} />
          <Route path="/resources" element={<Navigate to={localize('/projects')} replace />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/magma" element={<Magma />} />
          <Route path="/projects/magma/slider" element={<MagmaSlider />} />
          <Route path="/projects/magma/checkbox" element={<MagmaCheckbox />} />
          <Route path="/projects/magma/select" element={<MagmaSelect />} />
          <Route path="/projects/magma/switch" element={<MagmaSwitch />} />
          <Route path="/projects/magma/tabs" element={<MagmaTabs />} />
          <Route path="/projects/magma/dialog" element={<MagmaDialog />} />
          <Route path="/projects/magma/stepper" element={<MagmaStepper />} />
          <Route path="/projects/magma/calendar" element={<MagmaCalendar />} />
          <Route path="/projects/magma/spinner" element={<MagmaSpinner />} />
          <Route path="/projects/magma/progress" element={<MagmaProgress />} />
          <Route path="/projects/magma/table" element={<MagmaTable />} />
          <Route path="/projects/magma/button" element={<MagmaButton />} />
          <Route path="/projects/magma/drawer" element={<MagmaDrawer />} />
          <Route path="/projects/magma/toast" element={<MagmaToast />} />
          <Route path="/projects/magma/input" element={<MagmaInput />} />
          <Route path="/showcase" element={<Showcase />} />
          <Route path="/projects/magma/tooltip" element={<MagmaTooltip />} />
          <Route path="/projects/magma/animated-icons" element={<MagmaAnimatedIcons />} />
          <Route path="/projects/magma/file-upload" element={<MagmaFileUpload />} />
          <Route path="/projects/magma/rating" element={<MagmaRating />} />
          <Route path="/projects/magma/command-palette" element={<MagmaCommandPalette />} />
          <Route path="/projects/magma/pagination" element={<MagmaPagination />} />
          <Route path="/projects/magma/avatar" element={<MagmaAvatar />} />
          <Route path="/projects/magma/activity" element={<MagmaActivity />} />
          <Route path="/projects/magma/:id" element={<MagmaComponent />} />
          {/* Articles temporarily hidden - redirecting to home */}
          <Route path="/articles" element={<Navigate to={localize('/')} replace />} />
          <Route path="/articles/:id" element={<Navigate to={localize('/')} replace />} />
          <Route path="/project/cella-medical" element={<CellaMedical />} />
          <Route path="/project/:id" element={<ProjectDetail />} />

          {/* Legacy language redirects (e.g. /en/project/planibu -> /project/planibu) */}
          <Route path="/:lang/project/:id" element={<LegacyProjectRedirect />} />
          <Route path="/:lang/articles/:id" element={<Navigate to={localize('/')} replace />} />
          <Route path="/:lang/about" element={<Navigate to={localize('/about')} replace />} />
          <Route path="/:lang/soul" element={<Navigate to={localize('/')} replace />} />
          <Route path="/:lang/work" element={<Navigate to={localize('/projects')} replace />} />
          <Route path="/:lang/resources" element={<Navigate to={localize('/projects')} replace />} />
          <Route path="/:lang/projects" element={<Navigate to={localize('/projects')} replace />} />
          <Route path="/:lang/articles" element={<Navigate to={localize('/')} replace />} />
          <Route path="/:lang" element={<Navigate to={localize('/')} replace />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to={localize('/')} replace />} />
        </Routes>
      </Suspense>

      {!isShowcase && <SoulButton />}

      {/* Soul Right Drawer when queried from any page */}
      <Suspense fallback={null}>{isOpen && <SoulOverlay onClose={closeOverlay} />}</Suspense>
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
