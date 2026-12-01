import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { Heart, Mail, Lock, User, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
    const [displayName, setDisplayName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [confirmEmail, setConfirmEmail] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast({ title: 'Passwords don\'t match', variant: 'destructive' });
            return;
        }
        setLoading(true);
        try {
            await register(email, password, displayName);
            // If we get here without CONFIRM_EMAIL error, signup was instant (no confirmation needed)
            toast({ title: 'Account created!', description: 'Welcome to LifeSync.' });
            navigate('/');
        } catch (err: any) {
            if (err.message === 'CONFIRM_EMAIL') {
                setConfirmEmail(true);
            } else {
                toast({ title: 'Registration failed', description: err.message, variant: 'destructive' });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: `${window.location.origin}/` },
        });
        if (error) {
            toast({ title: 'Google Sign-In failed', description: error.message, variant: 'destructive' });
        }
    };

    // Email confirmation screen
    if (confirmEmail) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background p-4">
                <div className="fixed top-[-120px] right-[-80px] w-[300px] h-[300px] rounded-full opacity-20 gradient-coral blur-3xl" />
                <div className="w-full max-w-md animate-fade-in-up">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2.5 mb-3">
                            <div className="h-12 w-12 rounded-2xl gradient-coral flex items-center justify-center shadow-lg">
                                <Heart className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-display text-3xl font-bold text-foreground tracking-tight">LifeSync</span>
                        </div>
                    </div>
                    <div className="pillar-card-static text-center py-8 space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-full bg-mint/10 flex items-center justify-center animate-bounce-in">
                            <CheckCircle2 className="w-8 h-8 text-mint" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-foreground">Check your email</h3>
                        <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                            We sent a confirmation link to <strong className="text-foreground">{email}</strong>. Click the link to activate your account.
                        </p>
                        <Link to="/login" className="inline-block mt-4 text-primary hover:text-primary/80 text-sm font-semibold transition">
                            ← Back to sign in
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="fixed top-[-120px] left-[-80px] w-[300px] h-[300px] rounded-full opacity-15 gradient-lavender blur-3xl" />
            <div className="fixed bottom-[-100px] right-[-60px] w-[250px] h-[250px] rounded-full opacity-20 gradient-coral blur-3xl" />

            <div className="w-full max-w-md animate-fade-in-up">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2.5 mb-3">
                        <div className="h-12 w-12 rounded-2xl gradient-coral flex items-center justify-center shadow-lg">
                            <Heart className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-display text-3xl font-bold text-foreground tracking-tight">LifeSync</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Create your account to get started</p>
                </div>

                <div className="pillar-card-static space-y-6">
                    <button
                        onClick={handleGoogleSignIn}
                        className="w-full py-3 bg-card border border-border rounded-xl font-semibold text-foreground shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-3"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continue with Google
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-border" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">or</span>
                        <div className="flex-1 h-px bg-border" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-foreground mb-1.5">Display Name</label>
                            <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required
                                    className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition"
                                    placeholder="Your name" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-foreground mb-1.5">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                                    className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition"
                                    placeholder="you@example.com" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-foreground mb-1.5">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
                                    className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition"
                                    placeholder="Min 6 characters" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-foreground mb-1.5">Confirm Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required
                                    className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition"
                                    placeholder="Confirm your password" />
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full py-3 gradient-coral text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0">
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full" />
                                    Creating account...
                                </span>
                            ) : 'Create Account'}
                        </button>
                    </form>

                    <div className="text-center text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary hover:text-primary/80 font-semibold transition">
                            Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
