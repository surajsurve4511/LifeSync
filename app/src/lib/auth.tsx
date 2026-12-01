import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Session, AuthError } from '@supabase/supabase-js';

interface UserProfile {
    id: string;
    email: string;
    displayName: string;
    avatarUrl?: string;
    avatarLetter?: string;
    timezone?: string;
    locale?: string;
    onboardingCompleted?: boolean;
    subscriptionTier?: string;
    coupleId?: string | null;
    inviteCode?: string | null;
    role?: string;
}

interface AuthState {
    user: UserProfile | null;
    session: Session | null;
    isLoading: boolean;
    isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, displayName: string) => Promise<void>;
    logout: () => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/** Load user profile directly from Supabase tables */
async function loadUserProfile(userId: string, email: string, metadata: any): Promise<UserProfile> {
    // Try to get existing user row
    const { data: user } = await supabase.from('users').select('*').eq('id', userId).maybeSingle();

    if (!user) {
        // First-time login — create user and couple rows
        const displayName = metadata?.display_name || email.split('@')[0] || 'User';
        const role = metadata?.role || 'adult';
        const now = new Date().toISOString();
        await supabase.from('users').insert({
            id: userId,
            email,
            display_name: displayName,
            avatar_letter: displayName[0]?.toUpperCase() || 'U',
            role: role,
            created_at: now,
            updated_at: now,
        });

        // Only create a couple if it's an adult
        let coupleId = null;
        if (role !== 'child') {
            coupleId = crypto.randomUUID();
            await supabase.from('couples').insert({
                id: coupleId,
                partner1_id: userId,
                created_at: now,
            });
        }

        return {
            id: userId,
            email,
            displayName,
            avatarLetter: displayName[0]?.toUpperCase(),
            coupleId,
            onboardingCompleted: false,
            subscriptionTier: 'free',
            role: role,
        };
    }

    // Get couple ID (Adults or Children)
    let coupleId = null;
    let inviteCode = null;

    if (user.role === 'child') {
        const { data: child } = await supabase.from('children').select('couple_id').eq('user_id', userId).maybeSingle();
        coupleId = child?.couple_id || null;
    } else {
        const { data: couple } = await supabase
            .from('couples')
            .select('id, invite_code')
            .or(`partner1_id.eq.${userId},partner2_id.eq.${userId}`)
            .maybeSingle();
        coupleId = couple?.id || null;
        inviteCode = couple?.invite_code || null;
    }

    return {
        id: user.id,
        email: user.email,
        displayName: user.display_name || email.split('@')[0],
        avatarUrl: user.avatar_url,
        avatarLetter: user.avatar_letter,
        timezone: user.timezone,
        locale: user.locale,
        onboardingCompleted: user.onboarding_completed,
        subscriptionTier: user.subscription_tier,
        coupleId: coupleId,
        inviteCode: inviteCode,
        role: user.role || 'adult',
    };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = useState<AuthState>({
        user: null,
        session: null,
        isLoading: true,
        isAuthenticated: false,
    });

    const syncProfile = useCallback(async (session: Session | null) => {
        if (!session) {
            setState({ user: null, session: null, isLoading: false, isAuthenticated: false });
            return;
        }
        try {
            const profile = await loadUserProfile(
                session.user.id,
                session.user.email || '',
                session.user.user_metadata,
            );
            setState({ user: profile, session, isLoading: false, isAuthenticated: true });
        } catch (err) {
            console.error('Profile load error:', err);
            setState({
                user: {
                    id: session.user.id,
                    email: session.user.email || '',
                    displayName: session.user.user_metadata?.display_name || session.user.email?.split('@')[0] || 'User',
                },
                session,
                isLoading: false,
                isAuthenticated: true,
            });
        }
    }, []);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            syncProfile(session);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            syncProfile(session);
        });

        return () => subscription.unsubscribe();
    }, [syncProfile]);

    const login = useCallback(async (email: string, password: string) => {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw new Error(formatAuthError(error));
    }, []);

    const register = useCallback(async (email: string, password: string, displayName: string) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { display_name: displayName } },
        });
        if (error) throw new Error(formatAuthError(error));
        if (data.user && !data.session) {
            throw new Error('CONFIRM_EMAIL');
        }
    }, []);

    const logout = useCallback(async () => {
        await supabase.auth.signOut();
        setState({ user: null, session: null, isLoading: false, isAuthenticated: false });
    }, []);

    const resetPassword = useCallback(async (email: string) => {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw new Error(formatAuthError(error));
    }, []);

    const refreshProfile = useCallback(async () => {
        if (state.session) await syncProfile(state.session);
    }, [state.session, syncProfile]);

    return (
        <AuthContext.Provider value={{ ...state, login, register, logout, resetPassword, refreshProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}

function formatAuthError(error: AuthError): string {
    const msg = error.message?.toLowerCase() || '';
    if (msg.includes('invalid login credentials')) return 'Invalid email or password';
    if (msg.includes('user already registered')) return 'An account with this email already exists';
    if (msg.includes('email not confirmed')) return 'Please check your email and confirm your account';
    if (msg.includes('signup is not allowed')) return 'Signup is currently disabled';
    if (msg.includes('password') && msg.includes('characters')) return error.message;
    return error.message || 'An unexpected error occurred';
}
