import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/authContext';
import { LoadingScreen } from '@/components/shared/LoadingScreen';

export function RequireAuth() {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
