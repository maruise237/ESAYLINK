'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Link as LinkIcon, Mail, RefreshCw } from 'lucide-react'

export default function VerifyEmailPage() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email')

  useEffect(() => {
    // Check if user is already verified and logged in
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user && user.email_confirmed_at) {
        router.push('/dashboard')
      }
    }
    checkUser()
  }, [])

  const resendVerification = async () => {
    if (!email) {
      setError('Adresse email non trouvée')
      return
    }

    setLoading(true)
    setError('')
    setMessage('')

    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email
      })

      if (error) {
        setError(error.message)
      } else {
        setMessage('Email de vérification renvoyé avec succès !')
      }
    } catch (err) {
      setError('Une erreur inattendue s\'est produite')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center">
            <LinkIcon className="h-8 w-8 text-primary-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">EsayLink</span>
          </Link>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Vérifiez votre email
          </h2>
          
          <p className="text-gray-600 mb-6">
            Nous avons envoyé un lien de vérification à :
          </p>
          
          {email && (
            <p className="text-primary-600 font-medium mb-6 break-all">
              {email}
            </p>
          )}
          
          <p className="text-sm text-gray-500 mb-8">
            Cliquez sur le lien dans l'email pour activer votre compte. 
            Si vous ne voyez pas l'email, vérifiez votre dossier spam.
          </p>

          {message && (
            <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md text-sm mb-4">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm mb-4">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <button
              onClick={resendVerification}
              disabled={loading || !email}
              className="btn btn-primary w-full"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                  Envoi en cours...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Renvoyer l'email
                </div>
              )}
            </button>

            <Link
              href="/auth/login"
              className="btn btn-outline w-full"
            >
              Retour à la connexion
            </Link>
          </div>
        </div>

        {/* Help */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Problème avec la vérification ?{' '}
            <Link
              href="/contact"
              className="text-primary-600 hover:text-primary-500 font-medium"
            >
              Contactez-nous
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}