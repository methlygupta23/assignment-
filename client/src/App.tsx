import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/lib/authContext';
import { AppLayout } from '@/components/layout/AppLayout';
import Landing from '@/pages/Landing';

export default function App() {
  return (
    <TooltipProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="*" element={<Landing />} />
            </Routes>
          </AppLayout>
          <Toaster position="bottom-right" />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  );
}
