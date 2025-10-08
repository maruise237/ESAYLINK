'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  ExternalLinkIcon,
  CreditCardIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../../../../hooks/useAuth';
import ProtectedRoute from '../../../../../components/ProtectedRoute';
import { linkService } from '../../../../../lib/database';
import { validateUrl, validateLinkTitle, validateLinkDescription } from '../../../../../lib/validation';
import { lygosUtils } from '../../../../../lib/lygos';
import type { LinkWithStats, LinkUpdate } from '../../../../../types';

export default function EditLinkPage() {
  const { profile } = useAuth();
  const router = useRouter();
  const params = useParams();
  const linkId = params.id as string;

  const [link, setLink] = useState<LinkWithStats | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    description: '',
    is_lygos_payment: false,
    lygos_amount: '',
    lygos_currency: 'XOF',
    is_active: true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (profile && linkId) {
      loadLink();
    }
  }, [profile, linkId]);

  const loadLink = async () => {
    if (!profile) return;

    try {
      setLoading(true);
      const userLinks = await linkService.getLinksByUserId(profile.id);
      const foundLink = userLinks?.find(l => l.id === linkId);
      
      if (!foundLink) {
        router.push('/dashboard/links');
        return;
      }

      setLink(foundLink);
      setFormData({
        title: foundLink.title,
        url: foundLink.url || '',
        description: foundLink.description || '',
        is_lygos_payment: foundLink.is_lygos_payment,
        lygos_amount: foundLink.lygos_amount?.toString() || '',
        lygos_currency: foundLink.lygos_currency || 'XOF',
        is_active: foundLink.is_active
      });
    } catch (error) {
      console.error('Error loading link:', error);
      router.push('/dashboard/links');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Title validation
    const titleValidation = validateLinkTitle(formData.title);
    if (!titleValidation.isValid) {
      newErrors.title = titleValidation.error || 'Titre invalide';
    }

    // URL validation (only for regular links)
    if (!formData.is_lygos_payment) {
      const urlValidation = validateUrl(formData.url);
      if (!urlValidation.isValid) {
        newErrors.url = urlValidation.error || 'URL invalide';
      }
    }

    // Description validation (optional)
    if (formData.description) {
      const descValidation = validateLinkDescription(formData.description);
      if (!descValidation.isValid) {
        newErrors.description = descValidation.error || 'Description invalide';
      }
    }

    // Lygos payment validation
    if (formData.is_lygos_payment) {
      if (!formData.lygos_amount || parseFloat(formData.lygos_amount) <= 0) {
        newErrors.lygos_amount = 'Montant requis pour un lien de paiement';
      } else {
        const amount = parseFloat(formData.lygos_amount);
        if (!lygosUtils.validatePaymentAmount(amount, formData.lygos_currency)) {
          newErrors.lygos_amount = 'Montant invalide pour cette devise';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!profile || !link || !validateForm()) return;

    try {
      setSaving(true);

      const updateData: LinkUpdate = {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        is_active: formData.is_active
      };

      // Only update URL for regular links
      if (!formData.is_lygos_payment) {
        updateData.url = formData.url.trim();
      }

      // Update Lygos payment fields
      if (formData.is_lygos_payment) {
        updateData.lygos_amount = parseFloat(formData.lygos_amount);
        updateData.lygos_currency = formData.lygos_currency;
      } else {
        updateData.lygos_amount = null;
        updateData.lygos_currency = null;
      }

      await linkService.updateLink(link.id, updateData);
      router.push('/dashboard/links');
    } catch (error) {
      console.error('Error updating link:', error);
      setErrors({ submit: 'Erreur lors de la mise à jour du lien' });
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const supportedCurrencies = lygosUtils.getSupportedCurrencies();

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement du lien...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!link) {
    return null;
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center py-6">
              <Link
                href="/dashboard/links"
                className="mr-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <ArrowLeftIcon className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Modifier le lien</h1>
                <p className="text-gray-600 mt-1">
                  Modifiez les informations de votre lien
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Link Type Display */}
                  <div>
                    <label className="text-base font-medium text-gray-900">
                      Type de lien
                    </label>
                    <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        {formData.is_lygos_payment ? (
                          <>
                            <CreditCardIcon className="w-5 h-5 text-green-600 mr-2" />
                            <span className="text-sm font-medium text-gray-900">
                              Lien de paiement Lygos
                            </span>
                          </>
                        ) : (
                          <>
                            <ExternalLinkIcon className="w-5 h-5 text-blue-600 mr-2" />
                            <span className="text-sm font-medium text-gray-900">
                              Lien standard
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Le type de lien ne peut pas être modifié après création
                      </p>
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                      Titre *
                    </label>
                    <input
                      type="text"
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      className={`mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.title ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Mon super lien"
                      maxLength={100}
                    />
                    {errors.title && (
                      <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                    )}
                  </div>

                  {/* URL (only for regular links) */}
                  {!formData.is_lygos_payment && (
                    <div>
                      <label htmlFor="url" className="block text-sm font-medium text-gray-700">
                        URL *
                      </label>
                      <input
                        type="url"
                        id="url"
                        value={formData.url}
                        onChange={(e) => handleInputChange('url', e.target.value)}
                        className={`mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.url ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="https://example.com"
                      />
                      {errors.url && (
                        <p className="mt-1 text-sm text-red-600">{errors.url}</p>
                      )}
                    </div>
                  )}

                  {/* Lygos Payment Fields */}
                  {formData.is_lygos_payment && (
                    <div className="space-y-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <h3 className="text-sm font-medium text-green-800">
                        Configuration du paiement Lygos
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="lygos_amount" className="block text-sm font-medium text-gray-700">
                            Montant *
                          </label>
                          <input
                            type="number"
                            id="lygos_amount"
                            value={formData.lygos_amount}
                            onChange={(e) => handleInputChange('lygos_amount', e.target.value)}
                            className={`mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                              errors.lygos_amount ? 'border-red-300' : 'border-gray-300'
                            }`}
                            placeholder="1000"
                            min="1"
                            step="1"
                          />
                          {errors.lygos_amount && (
                            <p className="mt-1 text-sm text-red-600">{errors.lygos_amount}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="lygos_currency" className="block text-sm font-medium text-gray-700">
                            Devise
                          </label>
                          <select
                            id="lygos_currency"
                            value={formData.lygos_currency}
                            onChange={(e) => handleInputChange('lygos_currency', e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            {supportedCurrencies.map(currency => (
                              <option key={currency.code} value={currency.code}>
                                {currency.code} - {currency.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                      Description
                    </label>
                    <textarea
                      id="description"
                      rows={3}
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      className={`mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.description ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Description optionnelle de votre lien"
                      maxLength={500}
                    />
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                    )}
                    <p className="mt-1 text-sm text-gray-500">
                      {formData.description.length}/500 caractères
                    </p>
                  </div>

                  {/* Status */}
                  <div className="flex items-center">
                    <input
                      id="is_active"
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => handleInputChange('is_active', e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                      Lien actif (visible sur votre profil)
                    </label>
                  </div>

                  {/* Stats Display */}
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="text-sm font-medium text-blue-800 mb-2">
                      Statistiques du lien
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total des clics:</span>
                        <span className="ml-2 font-medium text-gray-900">
                          {link.click_count || 0}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Créé le:</span>
                        <span className="ml-2 font-medium text-gray-900">
                          {new Date(link.created_at).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Submit Error */}
                  {errors.submit && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-600">{errors.submit}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex justify-end space-x-3 pt-6 border-t">
                    <Link
                      href="/dashboard/links"
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Annuler
                    </Link>
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {saving ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Preview */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Aperçu</h3>
                  <button
                    onClick={() => setShowPreview(!showPreview)}
                    className="p-1 text-gray-400 hover:text-gray-600"
                  >
                    {showPreview ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {showPreview && (
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        {formData.is_lygos_payment ? (
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <CreditCardIcon className="w-5 h-5 text-green-600" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <ExternalLinkIcon className="w-5 h-5 text-blue-600" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {formData.title || 'Titre du lien'}
                        </h4>
                        {formData.description && (
                          <p className="text-xs text-gray-500 truncate mt-1">
                            {formData.description}
                          </p>
                        )}
                        {formData.is_lygos_payment && formData.lygos_amount && (
                          <div className="mt-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {lygosUtils.formatAmount(parseFloat(formData.lygos_amount), formData.lygos_currency)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-4 text-xs text-gray-500">
                  <p>Cet aperçu montre comment votre lien apparaîtra sur votre profil public.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}