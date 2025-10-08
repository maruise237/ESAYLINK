'use client'

import { useState, useEffect, useCallback } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { Profile } from '@/types'

interface AuthState {
  user: User | null
  profile: Profile | null
  loading: boolean
  error: string | null
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    profile: null,
    loading: true,
    error: null
  })

  const loadUserProfile = useCallback(async (user: User) => {
    try {
      // Optimisation: Utiliser un timeout pour éviter les blocages
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout')), 5000)
      )

      const profilePromise = supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      const { data: profile, error } = await Promise.race([profilePromise, timeoutPromise]) as any

      if (error && error.code !== 'PGRST116') {
        // PGRST116 is "not found" error, which is expected for new users
        throw error
      }

      setAuthState({
        user,
        profile: profile || null,
        loading: false,
        error: null
      })
    } catch (err: any) {
      // En cas d'erreur, on continue avec l'utilisateur mais sans profil
      setAuthState({
        user,
        profile: null,
        loading: false,
        error: err.message === 'Timeout' ? null : 'Erreur lors du chargement du profil'
      })
    }
  }, [])

  useEffect(() => {
    let mounted = true

    // Get initial session with timeout
    const getInitialSession = async () => {
      try {
        // Optimisation: Timeout plus court pour la session initiale
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Session timeout')), 3000)
        )

        const sessionPromise = supabase.auth.getSession()
        
        const { data: { session }, error } = await Promise.race([sessionPromise, timeoutPromise]) as any
        
        if (!mounted) return

        if (error) {
          setAuthState(prev => ({ ...prev, error: error.message, loading: false }))
          return
        }

        if (session?.user) {
          await loadUserProfile(session.user)
        } else {
          setAuthState(prev => ({ ...prev, loading: false }))
        }
      } catch (err: any) {
        if (!mounted) return
        
        // En cas de timeout, on considère que l'utilisateur n'est pas connecté
        setAuthState(prev => ({ 
          ...prev, 
          error: err.message === 'Session timeout' ? null : 'Erreur lors du chargement de la session', 
          loading: false 
        }))
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return

        if (event === 'SIGNED_IN' && session?.user) {
          await loadUserProfile(session.user)
        } else if (event === 'SIGNED_OUT') {
          setAuthState({
            user: null,
            profile: null,
            loading: false,
            error: null
          })
        } else if (event === 'TOKEN_REFRESHED' && session?.user) {
          // Optimisation: Ne pas recharger le profil lors du refresh du token
          setAuthState(prev => ({
            ...prev,
            user: session.user,
            loading: false
          }))
        }
      }
    )

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [loadUserProfile])

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    } catch (err) {
      setAuthState(prev => ({ 
        ...prev, 
        error: 'Erreur lors de la déconnexion' 
      }))
    }
  }

  const refreshProfile = async () => {
    if (authState.user) {
      await loadUserProfile(authState.user)
    }
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!authState.user) return

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', authState.user.id)
        .select()
        .single()

      if (error) throw error

      setAuthState(prev => ({
        ...prev,
        profile: data,
        error: null
      }))

      return { data, error: null }
    } catch (err: any) {
      const errorMessage = err.message || 'Erreur lors de la mise à jour du profil'
      setAuthState(prev => ({ ...prev, error: errorMessage }))
      return { data: null, error: errorMessage }
    }
  }

  const createProfile = async (profileData: Omit<Profile, 'id' | 'created_at' | 'updated_at'>) => {
    if (!authState.user) return

    try {
      const { data, error } = await supabase
        .from('profiles')
        .insert({
          id: authState.user.id,
          ...profileData
        })
        .select()
        .single()

      if (error) throw error

      setAuthState(prev => ({
        ...prev,
        profile: data,
        error: null
      }))

      return { data, error: null }
    } catch (err: any) {
      const errorMessage = err.message || 'Erreur lors de la création du profil'
      setAuthState(prev => ({ ...prev, error: errorMessage }))
      return { data: null, error: errorMessage }
    }
  }

  return {
    ...authState,
    signOut,
    refreshProfile,
    updateProfile,
    createProfile,
    isAuthenticated: !!authState.user,
    hasProfile: !!authState.profile
  }
}