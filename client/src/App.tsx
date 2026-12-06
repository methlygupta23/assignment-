import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/lib/authContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { GuestOnly } from '@/components/shared/GuestOnly';
import { RequireAuth } from '@/components/shared/RequireAuth';
import Landing from '@/pages/Landing';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import Analyze from '@/pages/Analyze';
import History from '@/pages/History';
import HistoryDetail from '@/pages/HistoryDetail';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <TooltipProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Landing />} />

              <Route element={<GuestOnly />}>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Route>

              <Route element={<RequireAuth />}>
                <Route path="/analyze" element={<Analyze />} />
                <Route path="/history" element={<History />} />
                <Route path="/history/:id" element={<HistoryDetail />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
          <Toaster position="bottom-right" />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  );
}
