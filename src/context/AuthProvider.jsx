import { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import { AuthContext } from './AuthContext';

export default function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((_event, currentSession) => {
                setLoading(true);
                setSession(currentSession);
                setProfile(null);
            });

        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        let active = true;

        async function loadProfile() {
            setError('');

            if (!session?.user) {
                setProfile(null);
                setLoading(false);
                return;
            }

            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single();

            if (!active) return;

            if (error) setError(error.message);
            else setProfile(data);

            setLoading(false);
        }

        loadProfile();

        return () => { active = false; };
    }, [session]);

    async function login(email, password) {
        return supabase.auth.signInWithPassword({
            email,
            password
        });
    }

    async function register(fullName, email, password) {
        return supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName
                }
            }
        });
    }

    async function logout() {
        return supabase.auth.signOut();
    }

    return (
        <AuthContext.Provider value={{
            session,
            user: session?.user ?? null,
            profile,
            loading,
            error,
            isAdmin: profile?.role === 'admin',
            login,
            register,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}
