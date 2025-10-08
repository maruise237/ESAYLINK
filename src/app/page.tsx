import Link from 'next/link'
import { ArrowRight, Link as LinkIcon, Smartphone, Globe, Heart } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="relative z-10">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <LinkIcon className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">EsayLink</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/auth/login"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Connexion
              </Link>
              <Link
                href="/auth/register"
                className="btn btn-primary btn-md"
              >
                Commencer gratuitement
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Une page unique pour
              <span className="text-primary-600"> tous vos liens</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              Créez votre page personnalisée regroupant tous vos liens vers vos réseaux sociaux, 
              boutiques en ligne, plateformes de paiement et bien plus encore. 
              Parfait pour les entrepreneurs et créateurs de contenu africains.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/auth/register"
                className="btn btn-primary btn-lg flex items-center gap-2"
              >
                Créer ma page gratuitement
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#demo"
                className="btn btn-outline btn-lg"
              >
                Voir la démo
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Pourquoi choisir EsayLink ?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Une solution simple, gratuite et adaptée aux besoins africains
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card text-center p-8">
              <div className="mx-auto h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center">
                <LinkIcon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                Liens illimités
              </h3>
              <p className="mt-2 text-gray-600">
                Ajoutez autant de liens que vous voulez. Réorganisez-les facilement par glisser-déposer.
              </p>
            </div>

            <div className="card text-center p-8">
              <div className="mx-auto h-12 w-12 rounded-lg bg-secondary-100 flex items-center justify-center">
                <Smartphone className="h-6 w-6 text-secondary-600" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                Optimisé mobile
              </h3>
              <p className="mt-2 text-gray-600">
                Interface responsive et performante, conçue pour une expérience mobile parfaite.
              </p>
            </div>

            <div className="card text-center p-8">
              <div className="mx-auto h-12 w-12 rounded-lg bg-success-100 flex items-center justify-center">
                <Globe className="h-6 w-6 text-success-600" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                Intégration Lygos
              </h3>
              <p className="mt-2 text-gray-600">
                Recevez des paiements directement via Lygos avec votre propre clé API.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-primary-600">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Prêt à commencer ?
              </h2>
              <p className="mt-4 text-lg text-primary-100">
                Créez votre page EsayLink en quelques minutes. C'est 100% gratuit !
              </p>
              <div className="mt-8 flex items-center justify-center gap-x-6">
                <Link
                  href="/auth/register"
                  className="btn bg-white text-primary-600 hover:bg-gray-50 btn-lg"
                >
                  Commencer maintenant
                </Link>
                <Link
                  href="#support"
                  className="btn btn-ghost text-white hover:bg-primary-700 btn-lg flex items-center gap-2"
                >
                  <Heart className="h-4 w-4" />
                  Faire un don
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center">
              <LinkIcon className="h-6 w-6 text-primary-400" />
              <span className="ml-2 text-lg font-bold text-white">EsayLink</span>
            </div>
            <p className="mt-4 text-gray-400">
              Simplifiez la gestion et le partage de vos liens
            </p>
            <div className="mt-6 flex items-center justify-center space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Confidentialité
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Conditions
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              © 2024 EsayLink. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}