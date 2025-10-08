'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  Bars3Icon,
  ExternalLinkIcon,
  CreditCardIcon
} from '@heroicons/react/24/outline';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useAuth } from '../../../hooks/useAuth';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { linkService } from '../../../lib/database';
import { lygosUtils } from '../../../lib/lygos';
import { t } from '../../../lib/i18n';
import { PlatformIcon, detectPlatform } from '../../../components/PlatformIcons';
import type { LinkWithStats } from '../../../types';

export default function LinksPage() {
  const { profile } = useAuth();
  const router = useRouter();
  
  const [links, setLinks] = useState<LinkWithStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [reordering, setReordering] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      loadLinks();
    }
  }, [profile]);

  const loadLinks = async () => {
    if (!profile) return;

    try {
      setLoading(true);
      const userLinks = await linkService.getLinksByUserId(profile.id);
      setLinks(userLinks || []);
    } catch (error) {
      console.error('Error loading links:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDragEnd = async (result: any) => {
    if (!result.destination) return;

    const items = Array.from(links);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update local state immediately
    setLinks(items);

    // Update order indices
    const updatedLinks = items.map((link, index) => ({
      ...link,
      position: index
    }));

    try {
      setReordering(true);
      await linkService.reorderLinks(profile!.id, updatedLinks.map(link => ({
        id: link.id,
        position: link.position
      })));
    } catch (error) {
      console.error('Error reordering links:', error);
      // Revert on error
      loadLinks();
    } finally {
      setReordering(false);
    }
  };

  const toggleLinkStatus = async (linkId: string, isActive: boolean) => {
    try {
      await linkService.updateLink(linkId, { is_active: !isActive });
      setLinks(links.map(link => 
        link.id === linkId ? { ...link, is_active: !isActive } : link
      ));
    } catch (error) {
      console.error('Error toggling link status:', error);
    }
  };

  const deleteLink = async (linkId: string) => {
    try {
      await linkService.deleteLink(linkId);
      setLinks(links.filter(link => link.id !== linkId));
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Error deleting link:', error);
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

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des liens...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Mes liens</h1>
                <p className="text-gray-600 mt-1">
                  Gérez vos liens et suivez leurs performances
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
          {links.length === 0 ? (
            /* Empty State */
            <div className="text-center py-12">
              <ExternalLinkIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun lien</h3>
              <p className="mt-1 text-sm text-gray-500">
                Commencez par ajouter votre premier lien pour partager vos contenus.
              </p>
              <div className="mt-6">
                <Link
                  href="/dashboard/links/new"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <PlusIcon className="w-4 h-4 mr-2" />
                  Ajouter mon premier lien
                </Link>
              </div>
            </div>
          ) : (
            /* Links List */
            <div className="bg-white rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">
                    {links.length} lien{links.length > 1 ? 's' : ''}
                  </h2>
                  <div className="text-sm text-gray-500">
                    Glissez-déposez pour réorganiser
                  </div>
                </div>
              </div>

              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="links">
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="divide-y divide-gray-200"
                    >
                      {links
                        .sort((a, b) => a.position - b.position)
                        .map((link, index) => (
                          <Draggable
                            key={link.id}
                            draggableId={link.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                className={`p-6 ${
                                  snapshot.isDragging ? 'bg-blue-50 shadow-lg' : 'bg-white'
                                } ${reordering ? 'opacity-50' : ''}`}
                              >
                                <div className="flex items-center space-x-4">
                                  {/* Drag Handle */}
                                  <div
                                    {...provided.dragHandleProps}
                                    className="cursor-grab active:cursor-grabbing"
                                  >
                                    <Bars3Icon className="w-5 h-5 text-gray-400" />
                                  </div>

                                  {/* Link Icon */}
                                  <div className="flex-shrink-0">
                                    {link.is_lygos_payment ? (
                                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                        <CreditCardIcon className="w-5 h-5 text-green-600" />
                                      </div>
                                    ) : (
                                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                        {(() => {
                                          const platform = detectPlatform(link.url);
                                          if (platform !== 'default') {
                                            return <PlatformIcon platform={platform} size={20} className="text-blue-600" />;
                                          }
                                          return <ExternalLinkIcon className="w-5 h-5 text-blue-600" />;
                                        })()}
                                      </div>
                                    )}
                                  </div>

                                  {/* Link Info */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-2">
                                      <h3 className="text-sm font-medium text-gray-900 truncate">
                                        {link.title}
                                      </h3>
                                      {link.is_lygos_payment && link.lygos_amount && (
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                          {lygosUtils.formatAmount(link.lygos_amount, link.lygos_currency || 'XOF')}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-sm text-gray-500 truncate mt-1">
                                      {link.url}
                                    </p>
                                    {link.description && (
                                      <p className="text-xs text-gray-400 truncate mt-1">
                                        {link.description}
                                      </p>
                                    )}
                                  </div>

                                  {/* Stats */}
                                  <div className="flex items-center space-x-6">
                                    <div className="text-center">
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

                                  {/* Actions */}
                                  <div className="flex items-center space-x-2">
                                    <button
                                      onClick={() => toggleLinkStatus(link.id, link.is_active)}
                                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                                      title={link.is_active ? 'Désactiver' : 'Activer'}
                                    >
                                      {link.is_active ? (
                                        <EyeSlashIcon className="w-4 h-4" />
                                      ) : (
                                        <EyeIcon className="w-4 h-4" />
                                      )}
                                    </button>

                                    <Link
                                      href={`/dashboard/links/${link.id}/edit`}
                                      className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                      title="Modifier"
                                    >
                                      <PencilIcon className="w-4 h-4" />
                                    </Link>

                                    <button
                                      onClick={() => setDeleteConfirm(link.id)}
                                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                      title="Supprimer"
                                    >
                                      <TrashIcon className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Supprimer le lien
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Êtes-vous sûr de vouloir supprimer ce lien ? Cette action est irréversible.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => deleteLink(deleteConfirm)}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}