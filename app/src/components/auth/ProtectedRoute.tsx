import { Navigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { Heart } from 'lucide-react';

/** Redirects to /login if not authenticated. Shows themed spinner while checking. */
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex flex-col h-screen items-center justify-center bg-background gap-4">
                <div className="h-12 w-12 rounded-2xl gradient-coral flex items-center justify-center shadow-lg animate-pulse">
                    <Heart className="w-6 h-6 text-white" />
                </div>
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary/20 border-t-primary" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}
