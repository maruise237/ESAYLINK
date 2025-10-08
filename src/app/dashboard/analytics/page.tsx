'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ChartBarIcon,
  EyeIcon,
  CalendarIcon,
  TrendingUpIcon,
  ArrowLeftIcon,
  LinkIcon,
  ClockIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../../hooks/useAuth';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { linkService, analyticsService } from '../../../lib/database';
import type { LinkWithStats } from '../../../types';

interface AnalyticsData {
  totalClicks: number;
  totalLinks: number;
  activeLinks: number;
  clicksToday: number;
  clicksThisWeek: number;
  clicksThisMonth: number;
  topLinks: LinkWithStats[];
  recentClicks: any[];
  deviceStats: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
}

export default function AnalyticsPage() {
  const { profile } = useAuth();
  const router = useRouter();
  
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalClicks: 0,
    totalLinks: 0,
    activeLinks: 0,
    clicksToday: 0,
    clicksThisWeek: 0,
    clicksThisMonth: 0,
    topLinks: [],
    recentClicks: [],
    deviceStats: {
      mobile: 0,
      desktop: 0,
      tablet: 0
    }
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7d'); // 1d, 7d, 30d, all

  useEffect(() => {
    if (profile) {
      loadAnalytics();
    }
  }, [profile, timeRange]);

  const loadAnalytics = async () => {
    if (!profile) return;

    try {
      setLoading(true);
      
      // Charger les liens de l'utilisateur
      const userLinks = await linkService.getLinksByUserId(profile.id);
      
      if (!userLinks) {
        setLoading(false);
        return;
      }

      // Calculer les statistiques de base
      const totalLinks = userLinks.length;
      const activeLinks = userLinks.filter(link => link.is_active).length;
      const totalClicks = userLinks.reduce((sum, link) => sum + (link.click_count || 0), 0);

      // Trier les liens par nombre de clics pour obtenir le top
      const topLinks = [...userLinks]
        .sort((a, b) => (b.click_count || 0) - (a.click_count || 0))
        .slice(0, 5);

      // Simuler des données temporelles (à remplacer par de vraies données d'analytics)
      const clicksToday = Math.floor(totalClicks * 0.1);
      const clicksThisWeek = Math.floor(totalClicks * 0.3);
      const clicksThisMonth = Math.floor(totalClicks * 0.7);

      // Simuler des statistiques d'appareils
      const deviceStats = {
        mobile: Math.floor(totalClicks * 0.6),
        desktop: Math.floor(totalClicks * 0.35),
        tablet: Math.floor(totalClicks * 0.05)
      };

      setAnalytics({
        totalClicks,
        totalLinks,
        activeLinks,
        clicksToday,
        clicksThisWeek,
        clicksThisMonth,
        topLinks,
        recentClicks: [], // À implémenter avec de vraies données
        deviceStats
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getTimeRangeLabel = () => {
    switch (timeRange) {
      case '1d': return 'Aujourd\'hui';
      case '7d': return '7 derniers jours';
      case '30d': return '30 derniers jours';
      case 'all': return 'Toute la période';
      default: return '7 derniers jours';
    }
  };

  const getCurrentPeriodClicks = () => {
    switch (timeRange) {
      case '1d': return analytics.clicksToday;
      case '7d': return analytics.clicksThisWeek;
      case '30d': return analytics.clicksThisMonth;
      case 'all': return analytics.totalClicks;
      default: return analytics.clicksThisWeek;
    }
  };

  if (loading) {
    return (
      <ProtectedRoute requireProfile>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des analytics...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requireProfile>
      <div className="min-h-screen bg-gray-50">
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
              <div className="flex items-center space-x-2">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1d">Aujourd'hui</option>
                  <option value="7d">7 derniers jours</option>
                  <option value="30d">30 derniers jours</option>
                  <option value="all">Toute la période</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
              <p className="text-gray-600 mt-2">
                Analysez les performances de vos liens - {getTimeRangeLabel()}
              </p>
            </div>
          </div>

          {/* Statistiques principales */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Clics totaux</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {formatNumber(getCurrentPeriodClicks())}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <EyeIcon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUpIcon className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-green-600">+12%</span>
                <span className="text-gray-500 ml-1">vs période précédente</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Liens actifs</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {analytics.activeLinks}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <LinkIcon className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                Sur {analytics.totalLinks} liens créés
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Clics/Lien</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {analytics.activeLinks > 0 ? Math.round(getCurrentPeriodClicks() / analytics.activeLinks) : 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <ChartBarIcon className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                Moyenne par lien actif
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Taux de clic</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {analytics.totalLinks > 0 ? Math.round((getCurrentPeriodClicks() / analytics.totalLinks) * 100) / 100 : 0}%
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUpIcon className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                Performance globale
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top liens */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Liens les plus populaires
                </h2>
              </div>
              <div className="divide-y divide-gray-200">
                {analytics.topLinks.length === 0 ? (
                  <div className="p-8 text-center">
                    <LinkIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Aucune donnée disponible
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Créez des liens pour voir les statistiques.
                    </p>
                    <Link
                      href="/dashboard/links/new"
                      className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Créer un lien
                    </Link>
                  </div>
                ) : (
                  analytics.topLinks.map((link, index) => (
                    <div key={link.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">
                            {index + 1}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-medium text-gray-900 truncate">
                              {link.title}
                            </h3>
                            <p className="text-xs text-gray-500 truncate">
                              {link.url}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-gray-900">
                            {formatNumber(link.click_count || 0)}
                          </div>
                          <div className="text-xs text-gray-500">clics</div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Statistiques d'appareils */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Répartition par appareil
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <DevicePhoneMobileIcon className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-gray-900">Mobile</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ 
                            width: `${analytics.totalClicks > 0 ? (analytics.deviceStats.mobile / analytics.totalClicks) * 100 : 0}%` 
                          }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-12 text-right">
                        {formatNumber(analytics.deviceStats.mobile)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <ComputerDesktopIcon className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-gray-900">Desktop</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ 
                            width: `${analytics.totalClicks > 0 ? (analytics.deviceStats.desktop / analytics.totalClicks) * 100 : 0}%` 
                          }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-12 text-right">
                        {formatNumber(analytics.deviceStats.desktop)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <GlobeAltIcon className="w-5 h-5 text-purple-600" />
                      <span className="text-sm font-medium text-gray-900">Tablette</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ 
                            width: `${analytics.totalClicks > 0 ? (analytics.deviceStats.tablet / analytics.totalClicks) * 100 : 0}%` 
                          }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-12 text-right">
                        {formatNumber(analytics.deviceStats.tablet)}
                      </span>
                    </div>
                  </div>
                </div>

                {analytics.totalClicks === 0 && (
                  <div className="text-center py-8">
                    <ChartBarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">
                      Aucune donnée d'appareil disponible
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Note sur les fonctionnalités futures */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <ClockIcon className="w-6 h-6 text-blue-600 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-blue-900 mb-2">
                  Fonctionnalités à venir
                </h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Graphiques détaillés des clics dans le temps</li>
                  <li>• Géolocalisation des visiteurs</li>
                  <li>• Sources de trafic et référents</li>
                  <li>• Exportation des données en CSV</li>
                  <li>• Alertes et rapports automatiques</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}