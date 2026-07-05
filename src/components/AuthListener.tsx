'use client';

import { useEffect } from 'react';
import { supabase } from '@/libs/supabase';

export default function AuthListener() {
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        const rememberMe = localStorage.getItem('autohub-remember-me') === 'true';
        const maxAge = rememberMe ? 'max-age=2592000;' : ''; // 30 days or session cookie
        document.cookie = `autohub-token=${session.access_token}; path=/; ${maxAge} SameSite=Lax`;
      } else {
        document.cookie = 'autohub-token=; path=/; max-age=0; SameSite=Lax';
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return null;
}
