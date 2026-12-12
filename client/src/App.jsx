import { useEffect } from 'react';
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SubmissionPage from './pages/SubmissionPage';
import ShortlistPage from './pages/ShortlistPage';
import ResultsPage from './pages/ResultsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

const isFileOrigin = typeof window !== 'undefined' && window.location.protocol === 'file:';
const AppRouter = isFileOrigin ? HashRouter : BrowserRouter;

function ScrollToTop() {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    if (!hash && !state?.scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, state]);

  return null;
}

export default function App() {
  return (
    <AppRouter>
      <EventProvider>
        <AuthProvider>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/shortlist" element={<ShortlistPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/submit"
              element={
                <ProtectedRoute>
                  <SubmissionPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<HomePage />} />
          </Routes>
          <Footer />
        </AuthProvider>
      </EventProvider>
    </AppRouter>
  );
}
