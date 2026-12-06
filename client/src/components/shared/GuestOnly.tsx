import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/lib/authContext';
import { LoadingScreen } from '@/components/shared/LoadingScreen';

export function GuestOnly() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (user) {
    return <Navigate to="/analyze" replace />;
  }

  return <Outlet />;
}
