'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Loader2 } from 'lucide-react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requireProfile?: boolean
  redirectTo?: string
}

export default function ProtectedRoute({ 
  children, 
  requireProfile = false, 
  redirectTo = '/auth/login' 
}: ProtectedRouteProps) {
  const { user, profile, loading, isAuthenticated, hasProfile } = useAuth()
  const router = useRouter()
  const [redirecting, setRedirecting] = useState(false)

  useEffect(() => {
    // Optimisation: Timeout pour éviter les blocages de redirection
    const redirectTimeout = setTimeout(() => {
      if (!loading && !redirecting) {
        if (!isAuthenticated) {
          setRedirecting(true)
          router.push(redirectTo)
          return
        }

        if (requireProfile && !hasProfile) {
          setRedirecting(true)
          router.push('/onboarding')
          return
        }
      }
    }, 100) // Petit délai pour éviter les redirections trop rapides

    return () => clearTimeout(redirectTimeout)
  }, [loading, isAuthenticated, hasProfile, requireProfile, router, redirectTo, redirecting])

  // Optimisation: Affichage de chargement plus rapide
  if (loading || redirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="relative">
            <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
            <div className="absolute inset-0 h-8 w-8 border-2 border-primary-200 rounded-full mx-auto"></div>
          </div>
          <p className="text-gray-600 text-sm">
            {redirecting ? 'Redirection...' : 'Chargement...'}
          </p>
          <div className="mt-2 w-32 h-1 bg-gray-200 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-primary-600 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  // Optimisation: Vérifications rapides sans re-render
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-4 w-4 bg-primary-600 rounded-full mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm">Redirection vers la connexion...</p>
          </div>
        </div>
      </div>
    )
  }

  if (requireProfile && !hasProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-4 w-4 bg-primary-600 rounded-full mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm">Configuration du profil...</p>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}