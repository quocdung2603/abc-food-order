import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { Toaster } from 'sonner';
import { ProtectedRoute, SignInPage } from '@frontend/shared-ui';
import { useAuthStore } from '@frontend/stores';
import DashboardPage from './pages/DashboardPage';

const App = () => {
  const accessToken = useAuthStore((state) => state.accessToken);

  return (
    <>
      <Toaster richColors />
      <BrowserRouter>
        <Routes>
          {/* public routes */}
          <Route
            path="/signin"
            element={accessToken ? <Navigate to="/" replace /> : <SignInPage />}
          />

          {/* protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<DashboardPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
