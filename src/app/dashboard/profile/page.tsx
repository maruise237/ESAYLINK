'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  UserIcon,
  AtSymbolIcon,
  CalendarIcon,
  LinkIcon,
  EyeIcon,
  PencilIcon,
  ArrowLeftIcon,
  ShareIcon,
  ExternalLinkIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../../hooks/useAuth';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { linkService, analyticsService } from '../../../lib/database';
import type { LinkWithStats } from '../../../types';

export default function ProfilePage() {
  const { profile, user } = useAuth();
  const router = useRouter();
  
  const [links, setLinks] = useState<LinkWithStats[]>([]);
  const [stats, setStats] = useState({
    totalLinks: 0,
    totalClicks: 0,
    activeLinks: 0
  });
  const [loading, setLoading] = useState(true);
  const [shareMessage, setShareMessage] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      loadProfileData();
    }
  }, [profile]);

  const loadProfileData = async () => {
    if (!profile) return;

    try {
      setLoading(true);
      
      // Charger les liens de l'utilisateur
      const userLinks = await linkService.getLinksByUserId(profile.id);
      setLinks(userLinks || []);

      // Calculer les statistiques
      const totalLinks = userLinks?.length || 0;
      const activeLinks = userLinks?.filter(link => link.is_active).length || 0;
      const totalClicks = userLinks?.reduce((sum, link) => sum + (link.click_count || 0), 0) || 0;

      setStats({
        totalLinks,
        activeLinks,
        totalClicks
      });
    } catch (error) {
      console.error('Error loading profile data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    const profileUrl = `${window.location.origin}/${profile?.username}`;
    
    try {
      await navigator.clipboard.writeText(profileUrl);
      setShareMessage('Lien copié dans le presse-papiers !');
      setTimeout(() => setShareMessage(null), 3000);
    } catch (error) {
      // Fallback pour les navigateurs qui ne supportent pas l'API clipboard
      const textArea = document.createElement('textarea');
      textArea.value = profileUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setShareMessage('Lien copié dans le presse-papiers !');
      setTimeout(() => setShareMessage(null), 3000);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <ProtectedRoute requireProfile>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement du profil...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requireProfile>
      <div className="min-h-screen bg-gray-50">
        {/* Message de partage */}
        {shareMessage && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in">
            {shareMessage}
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <ArrowLeftIcon className="w-5 h-5 mr-2" />
                  Retour au dashboard
                </Link>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleShare}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <ShareIcon className="w-4 h-4 mr-2" />
                  Partager
                </button>
                <Link
                  href={`/${profile?.username}`}
                  target="_blank"
                  className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <ExternalLinkIcon className="w-4 h-4 mr-2" />
                  Voir le profil public
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Informations du profil */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UserIcon className="w-12 h-12 text-blue-600" />
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {profile?.display_name || profile?.username}
                  </h1>
                  <p className="text-gray-600 mb-4">@{profile?.username}</p>
                  {profile?.bio && (
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {profile.bio}
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <AtSymbolIcon className="w-4 h-4 mr-3" />
                    {user?.email}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CalendarIcon className="w-4 h-4 mr-3" />
                    Membre depuis {profile?.created_at && formatDate(profile.created_at)}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <LinkIcon className="w-4 h-4 mr-3" />
                    esaylink.com/{profile?.username}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center justify-center w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <PencilIcon className="w-4 h-4 mr-2" />
                    Modifier le profil
                  </Link>
                </div>
              </div>
            </div>

            {/* Statistiques et liens */}
            <div className="lg:col-span-2 space-y-6">
              {/* Statistiques */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {stats.totalLinks}
                  </div>
                  <div className="text-sm text-gray-600">
                    Liens créés
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {stats.activeLinks}
                  </div>
                  <div className="text-sm text-gray-600">
                    Liens actifs
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {stats.totalClicks}
                  </div>
                  <div className="text-sm text-gray-600">
                    Clics totaux
                  </div>
                </div>
              </div>

              {/* Liste des liens */}
              <div className="bg-white rounded-lg shadow-sm">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">
                      Mes liens ({links.length})
                    </h2>
                    <Link
                      href="/dashboard/links"
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Gérer tous les liens
                    </Link>
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {links.length === 0 ? (
                    <div className="p-8 text-center">
                      <LinkIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Aucun lien créé
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Commencez par créer votre premier lien personnalisé.
                      </p>
                      <Link
                        href="/dashboard/links/new"
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Créer un lien
                      </Link>
                    </div>
                  ) : (
                    links.slice(0, 5).map((link) => (
                      <div key={link.id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3">
                              <div className={`w-3 h-3 rounded-full ${
                                link.is_active ? 'bg-green-500' : 'bg-gray-400'
                              }`} />
                              <div>
                                <h3 className="text-sm font-medium text-gray-900 truncate">
                                  {link.title}
                                </h3>
                                <p className="text-xs text-gray-500 truncate">
                                  {link.url}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <EyeIcon className="w-4 h-4 mr-1" />
                              {link.click_count || 0}
                            </div>
                            <Link
                              href={`/dashboard/links/${link.id}/edit`}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              Modifier
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}