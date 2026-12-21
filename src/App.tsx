import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PageSkeleton } from './components/LoadingSkeleton';
import { AppProvider } from './context/AppContext';
import { BrowsePage } from './pages/BrowsePage';

const NotesPage = lazy(() =>
  import('./pages/NotesPage').then((m) => ({ default: m.NotesPage }))
);
const QuestionPage = lazy(() =>
  import('./pages/QuestionPage').then((m) => ({ default: m.QuestionPage }))
);
const PracticePage = lazy(() =>
  import('./pages/PracticePage').then((m) => ({ default: m.PracticePage }))
);
const StatsPage = lazy(() =>
  import('./pages/StatsPage').then((m) => ({ default: m.StatsPage }))
);
const ApiDocsPage = lazy(() =>
  import('./pages/ApiDocsPage').then((m) => ({ default: m.ApiDocsPage }))
);
const BossChallengePage = lazy(() =>
  import('./pages/BossChallengePage').then((m) => ({ default: m.BossChallengePage }))
);
const SpeedRunPage = lazy(() =>
  import('./pages/SpeedRunPage').then((m) => ({ default: m.SpeedRunPage }))
);
const RewardsPage = lazy(() =>
  import('./pages/RewardsPage').then((m) => ({ default: m.RewardsPage }))
);

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route path="/" element={<BrowsePage />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/q/:id" element={<QuestionPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="/api-docs" element={<ApiDocsPage />} />
              <Route path="/secret/huashan" element={<BossChallengePage />} />
              <Route path="/speed-run" element={<SpeedRunPage />} />
              <Route path="/rewards" element={<RewardsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
