'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  UserIcon,
  KeyIcon,
  PaintBrushIcon,
  LanguageIcon,
  BellIcon,
  ShieldCheckIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../../hooks/useAuth';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { lygosUtils } from '../../../lib/lygos';
import { validateLygosApiKey } from '../../../lib/validation';
import { i18nUtils } from '../../../lib/i18n';
import type { ProfileUpdate } from '../../../types';

export default function SettingsPage() {
  const { profile, updateProfile, signOut } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Profile form
  const [profileForm, setProfileForm] = useState({
    display_name: '',
    bio: '',
    username: ''
  });

  // Lygos form
  const [lygosForm, setLygosForm] = useState({
    api_key: '',
    test_mode: true
  });

  // Language form
  const [languageForm, setLanguageForm] = useState({
    language: 'fr'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<Record<string, string>>({});

  useEffect(() => {
    if (profile) {
      setProfileForm({
        display_name: profile.display_name || '',
        bio: profile.bio || '',
        username: profile.username
      });

      setLygosForm({
        api_key: profile.lygos_api_key || '',
        test_mode: profile.lygos_test_mode || true
      });

      setLanguageForm({
        language: profile.language || 'fr'
      });
    }
  }, [profile]);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      setLoading(true);
      setErrors({});
      setSuccess({});

      const updateData: ProfileUpdate = {
        display_name: profileForm.display_name.trim() || null,
        bio: profileForm.bio.trim() || null
      };

      await updateProfile(updateData);
      setSuccess({ profile: 'Profil mis à jour avec succès' });
    } catch (error) {
      console.error('Error updating profile:', error);
      setErrors({ profile: 'Erreur lors de la mise à jour du profil' });
    } finally {
      setLoading(false);
    }
  };

  const handleLygosSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      setLoading(true);
      setErrors({});
      setSuccess({});

      // Validate API key if provided
      if (lygosForm.api_key) {
        const validation = validateLygosApiKey(lygosForm.api_key);
        if (!validation.isValid) {
          setErrors({ lygos: validation.error || 'Clé API invalide' });
          return;
        }

        // Test the API key
        try {
          const client = lygosUtils.createClient(lygosForm.api_key, lygosForm.test_mode);
          await client.getAccountInfo();
        } catch (error) {
          setErrors({ lygos: 'Clé API invalide ou compte inaccessible' });
          return;
        }
      }

      const updateData: ProfileUpdate = {
        lygos_api_key: lygosForm.api_key || null,
        lygos_test_mode: lygosForm.test_mode
      };

      await updateProfile(updateData);
      setSuccess({ lygos: 'Configuration Lygos mise à jour avec succès' });
    } catch (error) {
      console.error('Error updating Lygos config:', error);
      setErrors({ lygos: 'Erreur lors de la mise à jour de la configuration Lygos' });
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      setLoading(true);
      setErrors({});
      setSuccess({});

      const updateData: ProfileUpdate = {
        language: languageForm.language as 'fr' | 'en'
      };

      await updateProfile(updateData);
      
      // Update local storage
      i18nUtils.setLanguage(languageForm.language as 'fr' | 'en');
      
      setSuccess({ language: 'Langue mise à jour avec succès' });
    } catch (error) {
      console.error('Error updating language:', error);
      setErrors({ language: 'Erreur lors de la mise à jour de la langue' });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!profile) return;

    try {
      setLoading(true);
      // Note: In a real app, you'd implement account deletion
      // For now, we'll just sign out
      await signOut();
      router.push('/');
    } catch (error) {
      console.error('Error deleting account:', error);
      setErrors({ delete: 'Erreur lors de la suppression du compte' });
    } finally {
      setLoading(false);
      setShowDeleteConfirm(false);
    }
  };

  const tabs = [
    { id: 'profile', name: 'Profil', icon: UserIcon },
    { id: 'lygos', name: 'Lygos API', icon: KeyIcon },
    { id: 'appearance', name: 'Apparence', icon: PaintBrushIcon },
    { id: 'language', name: 'Langue', icon: LanguageIcon },
    { id: 'notifications', name: 'Notifications', icon: BellIcon },
    { id: 'security', name: 'Sécurité', icon: ShieldCheckIcon }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
                <p className="text-gray-600 mt-1">
                  Gérez vos préférences et configurations
                </p>
              </div>
              
              <Link
                href="/dashboard"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Retour au tableau de bord
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      {tab.name}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-sm">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-6">
                      Informations du profil
                    </h2>
                    
                    <form onSubmit={handleProfileSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                          Nom d'utilisateur
                        </label>
                        <input
                          type="text"
                          id="username"
                          value={profileForm.username}
                          disabled
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm bg-gray-50 text-gray-500"
                        />
                        <p className="mt-1 text-sm text-gray-500">
                          Le nom d'utilisateur ne peut pas être modifié
                        </p>
                      </div>

                      <div>
                        <label htmlFor="display_name" className="block text-sm font-medium text-gray-700">
                          Nom d'affichage
                        </label>
                        <input
                          type="text"
                          id="display_name"
                          value={profileForm.display_name}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, display_name: e.target.value }))}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Votre nom d'affichage"
                          maxLength={100}
                        />
                      </div>

                      <div>
                        <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
                          Biographie
                        </label>
                        <textarea
                          id="bio"
                          rows={4}
                          value={profileForm.bio}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Parlez-nous de vous..."
                          maxLength={500}
                        />
                        <p className="mt-1 text-sm text-gray-500">
                          {profileForm.bio.length}/500 caractères
                        </p>
                      </div>

                      {errors.profile && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-600">{errors.profile}</p>
                        </div>
                      )}

                      {success.profile && (
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-green-600">{success.profile}</p>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={loading}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          {loading ? 'Enregistrement...' : 'Enregistrer'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Lygos API Tab */}
                {activeTab === 'lygos' && (
                  <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-2">
                      Configuration Lygos API
                    </h2>
                    <p className="text-sm text-gray-600 mb-6">
                      Configurez votre clé API Lygos pour activer les paiements sur vos liens.
                    </p>
                    
                    <form onSubmit={handleLygosSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="api_key" className="block text-sm font-medium text-gray-700">
                          Clé API Lygos
                        </label>
                        <div className="mt-1 relative">
                          <input
                            type={showApiKey ? 'text' : 'password'}
                            id="api_key"
                            value={lygosForm.api_key}
                            onChange={(e) => setLygosForm(prev => ({ ...prev, api_key: e.target.value }))}
                            className="block w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Votre clé API Lygos"
                          />
                          <button
                            type="button"
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                          >
                            {showApiKey ? (
                              <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                            ) : (
                              <EyeIcon className="h-5 w-5 text-gray-400" />
                            )}
                          </button>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">
                          Obtenez votre clé API sur le tableau de bord Lygos
                        </p>
                      </div>

                      <div className="flex items-center">
                        <input
                          id="test_mode"
                          type="checkbox"
                          checked={lygosForm.test_mode}
                          onChange={(e) => setLygosForm(prev => ({ ...prev, test_mode: e.target.checked }))}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="test_mode" className="ml-2 block text-sm text-gray-900">
                          Mode test (recommandé pour les tests)
                        </label>
                      </div>

                      {lygosForm.api_key && (
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <h4 className="text-sm font-medium text-blue-800 mb-2">
                            Fonctionnalités activées
                          </h4>
                          <ul className="text-sm text-blue-700 space-y-1">
                            <li className="flex items-center">
                              <CheckIcon className="w-4 h-4 mr-2" />
                              Création de liens de paiement
                            </li>
                            <li className="flex items-center">
                              <CheckIcon className="w-4 h-4 mr-2" />
                              Suivi des transactions
                            </li>
                            <li className="flex items-center">
                              <CheckIcon className="w-4 h-4 mr-2" />
                              Webhooks de paiement
                            </li>
                          </ul>
                        </div>
                      )}

                      {errors.lygos && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-600">{errors.lygos}</p>
                        </div>
                      )}

                      {success.lygos && (
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-green-600">{success.lygos}</p>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={loading}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          {loading ? 'Enregistrement...' : 'Enregistrer'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Language Tab */}
                {activeTab === 'language' && (
                  <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-6">
                      Préférences de langue
                    </h2>
                    
                    <form onSubmit={handleLanguageSubmit} className="space-y-6">
                      <div>
                        <label className="text-base font-medium text-gray-900">
                          Langue de l'interface
                        </label>
                        <div className="mt-4 space-y-4">
                          <div className="flex items-center">
                            <input
                              id="lang-fr"
                              name="language"
                              type="radio"
                              value="fr"
                              checked={languageForm.language === 'fr'}
                              onChange={(e) => setLanguageForm(prev => ({ ...prev, language: e.target.value }))}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                            />
                            <label htmlFor="lang-fr" className="ml-3 block text-sm font-medium text-gray-700">
                              Français
                            </label>
                          </div>

                          <div className="flex items-center">
                            <input
                              id="lang-en"
                              name="language"
                              type="radio"
                              value="en"
                              checked={languageForm.language === 'en'}
                              onChange={(e) => setLanguageForm(prev => ({ ...prev, language: e.target.value }))}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                            />
                            <label htmlFor="lang-en" className="ml-3 block text-sm font-medium text-gray-700">
                              English
                            </label>
                          </div>
                        </div>
                      </div>

                      {errors.language && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-600">{errors.language}</p>
                        </div>
                      )}

                      {success.language && (
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-green-600">{success.language}</p>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={loading}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          {loading ? 'Enregistrement...' : 'Enregistrer'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                  <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-6">
                      Sécurité du compte
                    </h2>
                    
                    <div className="space-y-6">
                      <div className="border border-red-200 rounded-lg p-4">
                        <h3 className="text-lg font-medium text-red-900 mb-2">
                          Zone de danger
                        </h3>
                        <p className="text-sm text-red-700 mb-4">
                          La suppression de votre compte est irréversible. Toutes vos données seront perdues.
                        </p>
                        
                        <button
                          onClick={() => setShowDeleteConfirm(true)}
                          className="inline-flex items-center px-4 py-2 border border-red-300 rounded-lg text-sm font-medium text-red-700 bg-white hover:bg-red-50 transition-colors"
                        >
                          <TrashIcon className="w-4 h-4 mr-2" />
                          Supprimer mon compte
                        </button>
                      </div>

                      {errors.delete && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-600">{errors.delete}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Other tabs placeholder */}
                {['appearance', 'notifications'].includes(activeTab) && (
                  <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-6">
                      {tabs.find(t => t.id === activeTab)?.name}
                    </h2>
                    <div className="text-center py-12">
                      <p className="text-gray-500">
                        Cette section sera disponible dans une prochaine mise à jour.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md mx-4">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <XMarkIcon className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-medium text-gray-900">
                    Supprimer le compte
                  </h3>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">
                Êtes-vous absolument sûr de vouloir supprimer votre compte ? 
                Cette action est irréversible et toutes vos données seront perdues définitivement.
              </p>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleDeleteAccount}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? 'Suppression...' : 'Supprimer définitivement'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}