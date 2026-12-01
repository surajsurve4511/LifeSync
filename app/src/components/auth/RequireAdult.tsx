import { Navigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';

export const RequireAdult = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // If the user role is 'child', strictly redirect to root
  if (user?.role === 'child') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
