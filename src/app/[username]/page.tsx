'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  ExternalLinkIcon, 
  HeartIcon, 
  ShareIcon,
  CreditCardIcon,
  GlobeAltIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';
import { profileService, linkService, analyticsService } from '../../lib/database';
import { themeUtils } from '../../lib/themes';
import { lygosUtils } from '../../lib/lygos';
import { i18nUtils, t } from '../../lib/i18n';
import { PlatformIcon, detectPlatform } from '../../components/PlatformIcons';
import type { UserProfileWithLinks, LinkWithStats, Theme } from '../../types';

// Social platform icons mapping
const socialIcons: Record<string, React.ComponentType<any>> = {
  website: GlobeAltIcon,
  email: EnvelopeIcon,
  phone: PhoneIcon,
  location: MapPinIcon,
  default: ExternalLinkIcon
};

export default function PublicProfilePage() {
  const params = useParams();
  const username = params?.username as string;
  
  const [profile, setProfile] = useState<UserProfileWithLinks | null>(null);
  const [theme, setTheme] = useState<Theme | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shareMessage, setShareMessage] = useState<string | null>(null);

  useEffect(() => {
    if (username) {
      loadProfile();
    }
  }, [username]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get profile by username
      const profileData = await profileService.getProfileByUsername(username);
      if (!profileData) {
        setError('Profil non trouvé');
        return;
      }

      // Get user's links
      const links = await linkService.getLinksByUserId(profileData.id);
      
      // Combine profile with links
      const profileWithLinks: UserProfileWithLinks = {
        ...profileData,
        links: links || []
      };

      setProfile(profileWithLinks);

      // Apply theme if user has one
      if (profileData.theme_id) {
        const userTheme = themeUtils.getThemeById(profileData.theme_id);
        if (userTheme) {
          setTheme(userTheme);
          themeUtils.applyTheme(userTheme);
        }
      } else {
        // Apply default theme
        const defaultTheme = themeUtils.getThemeById('modern-blue');
        if (defaultTheme) {
          setTheme(defaultTheme);
          themeUtils.applyTheme(defaultTheme);
        }
      }
    } catch (err) {
      console.error('Error loading profile:', err);
      setError('Erreur lors du chargement du profil');
    } finally {
      setLoading(false);
    }
  };

  const handleLinkClick = async (link: LinkWithStats) => {
    try {
      // Record click analytics
      await analyticsService.recordLinkClick(link.id, {
        userAgent: navigator.userAgent,
        referrer: document.referrer,
        timestamp: new Date().toISOString()
      });

      // Handle different link types
      if (link.is_lygos_payment && link.lygos_amount && profile?.lygos_api_key) {
        // Handle Lygos payment link
        const paymentResult = await lygosUtils.generatePaymentLink(
          profile.lygos_api_key,
          link.lygos_amount,
          link.lygos_currency || 'XOF',
          link.lygos_description || link.title,
          {
            linkId: link.id,
            userId: profile.id,
            username: profile.username
          }
        );

        if (paymentResult.success && paymentResult.paymentUrl) {
          window.open(paymentResult.paymentUrl, '_blank');
        } else {
          console.error('Payment link generation failed:', paymentResult.error);
        }
      } else {
        // Regular link - open in new tab
        window.open(link.url, '_blank');
      }
    } catch (error) {
      console.error('Error handling link click:', error);
      // Still open the link even if analytics fails
      window.open(link.url, '_blank');
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    const title = profile ? `${profile.display_name} - EsayLink` : 'EsayLink';
    const text = profile?.bio || 'Découvrez mes liens sur EsayLink';

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(url);
        setShareMessage('Lien copié dans le presse-papiers !');
        setTimeout(() => setShareMessage(null), 3000);
      } catch (error) {
        console.error('Failed to copy to clipboard:', error);
      }
    }
  };

  const getIconForLink = (link: LinkWithStats) => {
    if (link.is_lygos_payment) {
      return CreditCardIcon;
    }

    // Try to determine icon based on URL
    const url = link.url.toLowerCase();
    if (url.includes('mailto:')) return EnvelopeIcon;
    if (url.includes('tel:')) return PhoneIcon;
    if (url.includes('maps.') || url.includes('goo.gl/maps')) return MapPinIcon;
    
    // Detect platform and return PlatformIcon component
    const platform = detectPlatform(link.url);
    if (platform !== 'default') {
      return () => <PlatformIcon platform={platform} size={20} />;
    }
    
    return socialIcons[link.icon_name || 'default'] || ExternalLinkIcon;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Profil non trouvé
          </h1>
          <p className="text-gray-600 mb-6">
            Le profil que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <Link 
            href="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme?.config.backgroundColor || '#F8FAFC' }}>
      {/* Share message */}
      {shareMessage && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in">
          {shareMessage}
        </div>
      )}

      <div className="max-w-md mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="text-center mb-8">
          {/* Avatar */}
          <div className="relative mb-4">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.display_name}
                className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div 
                className="w-24 h-24 rounded-full mx-auto flex items-center justify-center text-2xl font-bold text-white shadow-lg"
                style={{ backgroundColor: theme?.config.primaryColor || '#3B82F6' }}
              >
                {profile.display_name.charAt(0).toUpperCase()}
              </div>
            )}
            
            {/* Share button */}
            <button
              onClick={handleShare}
              className="absolute -top-2 -right-2 p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
              title="Partager ce profil"
            >
              <ShareIcon className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          {/* Name and bio */}
          <h1 
            className="text-2xl font-bold mb-2"
            style={{ color: theme?.config.textColor || '#1F2937' }}
          >
            {profile.display_name}
          </h1>
          
          {profile.bio && (
            <p 
              className="text-sm opacity-80 max-w-xs mx-auto"
              style={{ color: theme?.config.textColor || '#1F2937' }}
            >
              {profile.bio}
            </p>
          )}
        </div>

        {/* Links */}
        <div className="space-y-4 mb-8">
          {profile.links.length === 0 ? (
            <div className="text-center py-8">
              <p 
                className="text-sm opacity-60"
                style={{ color: theme?.config.textColor || '#1F2937' }}
              >
                Aucun lien disponible pour le moment
              </p>
            </div>
          ) : (
            profile.links
              .filter(link => link.is_active)
              .sort((a, b) => a.position - b.position)
              .map((link) => {
                const IconComponent = getIconForLink(link);
                
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link)}
                    className="w-full p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 transform hover:scale-[1.02] text-left"
                    style={{
                      backgroundColor: theme?.config.cardStyle === 'flat' ? 'white' : 
                                     theme?.config.cardStyle === 'elevated' ? 'white' : 
                                     theme?.config.cardStyle === 'outlined' ? 'transparent' : 'white',
                      borderRadius: theme?.config.borderRadius || '12px',
                      border: theme?.config.cardStyle === 'outlined' ? `1px solid ${theme?.config.primaryColor}20` : 'none',
                      boxShadow: theme?.config.cardStyle === 'elevated' ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 
                                theme?.config.cardStyle === 'flat' ? 'none' : '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <div 
                        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${theme?.config.primaryColor || '#3B82F6'}20` }}
                      >
                        <IconComponent 
                          className="w-5 h-5"
                          style={{ color: theme?.config.primaryColor || '#3B82F6' }}
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 
                          className="font-medium text-sm truncate"
                          style={{ color: theme?.config.textColor || '#1F2937' }}
                        >
                          {link.title}
                        </h3>
                        
                        {link.description && (
                          <p 
                            className="text-xs opacity-70 truncate mt-1"
                            style={{ color: theme?.config.textColor || '#1F2937' }}
                          >
                            {link.description}
                          </p>
                        )}
                        
                        {link.is_lygos_payment && link.lygos_amount && (
                          <p 
                            className="text-xs font-medium mt-1"
                            style={{ color: theme?.config.accentColor || '#10B981' }}
                          >
                            {lygosUtils.formatAmount(link.lygos_amount, link.lygos_currency || 'XOF')}
                          </p>
                        )}
                      </div>
                      
                      <ExternalLinkIcon 
                        className="w-4 h-4 opacity-40"
                        style={{ color: theme?.config.textColor || '#1F2937' }}
                      />
                    </div>
                  </button>
                );
              })
          )}
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <HeartIcon className="w-4 h-4 text-red-500" />
            <span 
              className="text-xs opacity-60"
              style={{ color: theme?.config.textColor || '#1F2937' }}
            >
              {t('public.poweredBy')}
            </span>
          </div>
          
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 text-xs font-medium rounded-full transition-colors"
            style={{
              backgroundColor: `${theme?.config.primaryColor || '#3B82F6'}10`,
              color: theme?.config.primaryColor || '#3B82F6'
            }}
          >
            {t('public.createYours')}
          </Link>
        </div>
      </div>
    </div>
  );
}