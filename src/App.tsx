import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ArchiveProvider } from './context/ArchiveContext';
import { BackgroundPage } from './pages/BackgroundPage';
import { CasesPage } from './pages/CasesPage';
import { CulturePage, MilitaryDiplomacyPage } from './pages/CultureMilitaryPage';
import { DailyLifePage } from './pages/DailyLifePage';
import { EconomyPage } from './pages/EconomyPage';
import { AftermathPage, GalleryPage, LearningPage } from './pages/GalleryLearningAftermathPage';
import { GraphPage } from './pages/GraphPage';
import { HomePage } from './pages/HomePage';
import { MapPage } from './pages/MapPage';
import { PeoplePage } from './pages/PeoplePage';
import { GlossaryPage, PerspectivesPage } from './pages/PerspectivesGlossaryPage';
import { SearchPage, WorkbenchPage } from './pages/SearchWorkbenchPage';
import { SourcesPage } from './pages/SourcesPage';
import { TimelinePage } from './pages/TimelinePage';
import { TopicsPage } from './pages/TopicsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <ArchiveProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/background" element={<BackgroundPage />} />
            <Route path="/background/:id" element={<BackgroundPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/timeline/:id" element={<TimelinePage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/people/:id" element={<PeoplePage />} />
            <Route path="/topics" element={<TopicsPage />} />
            <Route path="/topics/:id" element={<TopicsPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/map/:id" element={<MapPage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/cases/:id" element={<CasesPage />} />
            <Route path="/daily-life" element={<DailyLifePage />} />
            <Route path="/economy" element={<EconomyPage />} />
            <Route path="/culture" element={<CulturePage />} />
            <Route path="/military-diplomacy" element={<MilitaryDiplomacyPage />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="/sources/:id" element={<SourcesPage />} />
            <Route path="/perspectives" element={<PerspectivesPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/graph" element={<GraphPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route path="/aftermath" element={<AftermathPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/workbench" element={<WorkbenchPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ArchiveProvider>
  );
};
export default App;
