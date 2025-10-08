'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Link as LinkIcon, User, AtSign, FileText, ArrowRight } from 'lucide-react'
import ProtectedRoute from '@/components/ProtectedRoute'

function OnboardingContent() {
  const [formData, setFormData] = useState({
    username: '',
    display_name: '',
    bio: '',
    avatar_url: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState(1)
  const { createProfile, user } = useAuth()
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateUsername = async (username: string) => {
    if (username.length < 3) {
      return 'Le nom d\'utilisateur doit contenir au moins 3 caractères'
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      return 'Le nom d\'utilisateur ne peut contenir que des lettres, chiffres, tirets et underscores'
    }
    return null
  }

  const handleNext = async () => {
    if (step === 1) {
      const usernameError = await validateUsername(formData.username)
      if (usernameError) {
        setError(usernameError)
        return
      }
      setError('')
      setStep(2)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const profileData = {
        username: formData.username.toLowerCase(),
        display_name: formData.display_name || formData.username,
        bio: formData.bio,
        avatar_url: formData.avatar_url || null,
        email: user?.email || ''
      }

      const { error } = await createProfile(profileData)
      
      if (error) {
        setError(error)
        return
      }

      router.push('/dashboard')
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
          <LinkIcon className="h-12 w-12 text-primary-600 mx-auto" />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Bienvenue sur EsayLink !
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Configurons votre profil en quelques étapes
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center space-x-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            1
          </div>
          <div className={`w-8 h-1 ${
            step >= 2 ? 'bg-primary-600' : 'bg-gray-200'
          }`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            2
          </div>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Choisissez votre nom d'utilisateur
                </h3>
                <p className="text-sm text-gray-600">
                  Ce sera votre lien unique sur EsayLink
                </p>
              </div>

              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Nom d'utilisateur
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <AtSign className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    className="input pl-10"
                    placeholder="votrenom"
                  />
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Votre lien sera: esaylink.com/{formData.username || 'votrenom'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="btn btn-primary btn-lg w-full"
              >
                <span>Continuer</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Personnalisez votre profil
                </h3>
                <p className="text-sm text-gray-600">
                  Ces informations apparaîtront sur votre page publique
                </p>
              </div>

              <div>
                <label htmlFor="display_name" className="block text-sm font-medium text-gray-700">
                  Nom d'affichage
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="display_name"
                    name="display_name"
                    type="text"
                    value={formData.display_name}
                    onChange={handleChange}
                    className="input pl-10"
                    placeholder="Votre nom complet"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
                  Bio (optionnel)
                </label>
                <div className="mt-1 relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <FileText className="h-5 w-5 text-gray-400" />
                  </div>
                  <textarea
                    id="bio"
                    name="bio"
                    rows={3}
                    value={formData.bio}
                    onChange={handleChange}
                    className="input pl-10 resize-none"
                    placeholder="Parlez-nous de vous..."
                  />
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  {formData.bio.length}/160 caractères
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn btn-outline flex-1"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary flex-1"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Création...
                    </div>
                  ) : (
                    'Créer mon profil'
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  return (
    <ProtectedRoute>
      <OnboardingContent />
    </ProtectedRoute>
  )
}