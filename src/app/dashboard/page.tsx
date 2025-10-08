'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  PlusIcon,
  LinkIcon,
  EyeIcon,
  ChartBarIcon,
  UserIcon,
  Cog6ToothIcon,
  ArrowTrendingUpIcon,
  CalendarIcon,
  CursorArrowRaysIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../hooks/useAuth';
import ProtectedRoute from '../../components/ProtectedRoute';
import DashboardLayout from '../../components/DashboardLayout';
import { PlatformIcon, detectPlatform } from '../../components/PlatformIcons';
import { analyticsService, linkService } from '../../lib/database';
import type { DashboardStats, Link as LinkType, LinkWithStats } from '../../types';

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const router = useRouter();
  
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentLinks, setRecentLinks] = useState<LinkWithStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Optimisation: Chargement immédiat même sans profil complet
    if (user) {
      loadDashboardData();
    }
  }, [user, profile]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Optimisation: Utiliser l'ID utilisateur directement si le profil n'est pas encore chargé
      const userId = profile?.id || user?.id;
      if (!userId) return;

      // Optimisation: Chargement en parallèle avec timeout
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout')), 8000)
      );

      const statsPromise = analyticsService.getUserStats(userId).catch(() => ({
        totalLinks: 0,
        totalClicks: 0,
        clicksThisMonth: 0,
        topLink: null
      }));

      const linksPromise = linkService.getLinksByUserId(userId).catch(() => []);

      try {
        const [userStats, links] = await Promise.race([
          Promise.all([statsPromise, linksPromise]),
          timeoutPromise
        ]) as any;

        setStats(userStats);
        
        const recentLinksData = links
          ?.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .slice(0, 5) || [];
        
        setRecentLinks(recentLinksData);
      } catch (timeoutError) {
        console.warn('Dashboard data loading timeout, using defaults');
        setStats({
          totalLinks: 0,
          totalClicks: 0,
          clicksThisMonth: 0,
          topLink: null
        });
        setRecentLinks([]);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      // Définir des valeurs par défaut en cas d'erreur
      setStats({
        totalLinks: 0,
        totalClicks: 0,
        clicksThisMonth: 0,
        topLink: null
      });
      setRecentLinks([]);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement du tableau de bord...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {getGreeting()}, {profile?.display_name}
                </h1>
                <p className="text-gray-600 mt-1">
                  Voici un aperçu de votre activité EsayLink
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Link
                  href={`/${profile?.username}`}
                  target="_blank"
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                >
                  <EyeIcon className="w-4 h-4 mr-2" />
                  Voir ma page
                </Link>
                
                <Link
                  href="/dashboard/links/new"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <PlusIcon className="w-4 h-4 mr-2" />
                  Ajouter un lien
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <LinkIcon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total des liens</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.totalLinks || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CursorArrowRaysIcon className="h-8 w-8 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total des clics</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(stats?.totalClicks || 0)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CalendarIcon className="h-8 w-8 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Ce mois-ci</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(stats?.clicksThisMonth || 0)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ArrowTrendingUpIcon className="h-8 w-8 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Taux de conversion</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.conversionRate ? `${stats.conversionRate.toFixed(1)}%` : '0%'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Links */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium text-gray-900">Liens récents</h2>
                    <Link
                      href="/dashboard/links"
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Voir tous
                    </Link>
                  </div>
                </div>
                
                <div className="p-6">
                  {recentLinks.length === 0 ? (
                    <div className="text-center py-8">
                      <LinkIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun lien</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Commencez par ajouter votre premier lien.
                      </p>
                      <div className="mt-6">
                        <Link
                          href="/dashboard/links/new"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                          <PlusIcon className="w-4 h-4 mr-2" />
                          Ajouter un lien
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {recentLinks.map((link) => (
                        <div key={link.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center flex-1 min-w-0">
                            <div className="flex-shrink-0 mr-3">
                              <PlatformIcon 
                                platform={detectPlatform(link.url)} 
                                className="w-6 h-6" 
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-sm font-medium text-gray-900 truncate">
                                {link.title}
                              </h3>
                              <p className="text-sm text-gray-500 truncate">
                                {link.url}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 ml-4">
                            <div className="text-right">
                              <p className="text-sm font-medium text-gray-900">
                                {formatNumber(link.click_count || 0)}
                              </p>
                              <p className="text-xs text-gray-500">clics</p>
                            </div>
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                              link.is_active 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {link.is_active ? 'Actif' : 'Inactif'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">Actions rapides</h2>
                </div>
                
                <div className="p-6 space-y-4">
                  <Link
                    href="/dashboard/links/new"
                    className="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <PlusIcon className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-sm font-medium text-gray-900">Ajouter un lien</span>
                  </Link>
                  
                  <Link
                    href="/dashboard/profile"
                    className="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <UserIcon className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-sm font-medium text-gray-900">Modifier le profil</span>
                  </Link>
                  
                  <Link
                    href="/dashboard/analytics"
                    className="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <ChartBarIcon className="h-5 w-5 text-purple-600 mr-3" />
                    <span className="text-sm font-medium text-gray-900">Voir les statistiques</span>
                  </Link>
                  
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <Cog6ToothIcon className="h-5 w-5 text-gray-600 mr-3" />
                    <span className="text-sm font-medium text-gray-900">Paramètres</span>
                  </Link>
                </div>
              </div>

              {/* Profile Summary */}
              <div className="bg-white rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">Mon profil</h2>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    {profile?.avatar_url ? (
                      <img
                        src={profile.avatar_url}
                        alt={profile.display_name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
                        {profile?.display_name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">
                        {profile?.display_name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        @{profile?.username}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">URL publique:</span>
                    </div>
                    <div className="p-2 bg-gray-50 rounded text-xs font-mono text-gray-700 break-all">
                      {typeof window !== 'undefined' && `${window.location.origin}/${profile?.username}`}
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <Link
                      href={`/${profile?.username}`}
                      target="_blank"
                      className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <EyeIcon className="w-4 h-4 mr-2" />
                      Voir ma page
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}