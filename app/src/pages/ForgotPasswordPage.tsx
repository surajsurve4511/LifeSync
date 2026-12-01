import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { Heart, Mail, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const { resetPassword } = useAuth();
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await resetPassword(email);
            setSent(true);
        } catch (err: any) {
            toast({ title: 'Error', description: err.message, variant: 'destructive' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            {/* Decorative blobs */}
            <div className="fixed top-[-120px] right-[-80px] w-[300px] h-[300px] rounded-full opacity-20 gradient-coral blur-3xl" />
            <div className="fixed bottom-[-100px] left-[-60px] w-[250px] h-[250px] rounded-full opacity-15 gradient-mint blur-3xl" />

            <div className="w-full max-w-md animate-fade-in-up">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2.5 mb-3">
                        <div className="h-12 w-12 rounded-2xl gradient-coral flex items-center justify-center shadow-lg">
                            <Heart className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-display text-3xl font-bold text-foreground tracking-tight">LifeSync</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Reset your password</p>
                </div>

                {/* Card */}
                <div className="pillar-card-static">
                    {sent ? (
                        <div className="text-center space-y-4 py-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-mint/10 flex items-center justify-center animate-bounce-in">
                                <CheckCircle2 className="w-8 h-8 text-mint" />
                            </div>
                            <h3 className="font-display text-lg font-bold text-foreground">Check your email</h3>
                            <p className="text-muted-foreground text-sm">
                                We've sent a password reset link to your email.
                            </p>
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-1 mt-4 text-primary hover:text-primary/80 text-sm font-semibold transition"
                            >
                                ← Back to sign in
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-foreground mb-1.5">Email address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 gradient-coral text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50"
                            >
                                {loading ? 'Sending...' : 'Send Reset Link'}
                            </button>

                            <div className="text-center text-sm text-muted-foreground">
                                <Link to="/login" className="text-primary hover:text-primary/80 font-semibold transition">
                                    ← Back to sign in
                                </Link>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
