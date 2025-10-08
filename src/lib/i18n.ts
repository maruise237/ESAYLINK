// Internationalization utilities for French and English support
import type { Language, TranslationKey } from '../types';

// Translation dictionaries
const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.dashboard': 'Tableau de bord',
    'nav.profile': 'Profil',
    'nav.settings': 'Paramètres',
    'nav.logout': 'Déconnexion',
    'nav.login': 'Connexion',
    'nav.register': 'Inscription',

    // Common
    'common.save': 'Enregistrer',
    'common.cancel': 'Annuler',
    'common.delete': 'Supprimer',
    'common.edit': 'Modifier',
    'common.add': 'Ajouter',
    'common.create': 'Créer',
    'common.update': 'Mettre à jour',
    'common.loading': 'Chargement...',
    'common.error': 'Erreur',
    'common.success': 'Succès',
    'common.warning': 'Attention',
    'common.info': 'Information',
    'common.confirm': 'Confirmer',
    'common.close': 'Fermer',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.previous': 'Précédent',
    'common.finish': 'Terminer',
    'common.optional': 'Optionnel',
    'common.required': 'Requis',
    'common.yes': 'Oui',
    'common.no': 'Non',

    // Authentication
    'auth.login.title': 'Connexion à EsayLink',
    'auth.login.subtitle': 'Connectez-vous à votre compte',
    'auth.login.email': 'Adresse e-mail',
    'auth.login.password': 'Mot de passe',
    'auth.login.submit': 'Se connecter',
    'auth.login.forgot': 'Mot de passe oublié ?',
    'auth.login.noAccount': 'Pas de compte ?',
    'auth.login.signUp': 'Inscrivez-vous',
    'auth.register.title': 'Créer un compte EsayLink',
    'auth.register.subtitle': 'Rejoignez des milliers d\'utilisateurs',
    'auth.register.email': 'Adresse e-mail',
    'auth.register.password': 'Mot de passe',
    'auth.register.confirmPassword': 'Confirmer le mot de passe',
    'auth.register.username': 'Nom d\'utilisateur',
    'auth.register.displayName': 'Nom d\'affichage',
    'auth.register.submit': 'Créer le compte',
    'auth.register.hasAccount': 'Déjà un compte ?',
    'auth.register.signIn': 'Connectez-vous',
    'auth.register.terms': 'En créant un compte, vous acceptez nos',
    'auth.register.termsLink': 'Conditions d\'utilisation',
    'auth.register.privacy': 'et notre',
    'auth.register.privacyLink': 'Politique de confidentialité',
    'auth.verify.title': 'Vérifiez votre e-mail',
    'auth.verify.message': 'Nous avons envoyé un lien de vérification à',
    'auth.verify.resend': 'Renvoyer l\'e-mail',
    'auth.verify.resent': 'E-mail de vérification renvoyé',

    // Onboarding
    'onboarding.title': 'Configurez votre profil',
    'onboarding.subtitle': 'Personnalisez votre page de liens',
    'onboarding.step1': 'Informations de base',
    'onboarding.step2': 'Personnalisation',
    'onboarding.username': 'Nom d\'utilisateur',
    'onboarding.username.placeholder': 'votre-nom-utilisateur',
    'onboarding.username.help': 'Votre URL sera: esaylink.com/votre-nom-utilisateur',
    'onboarding.displayName': 'Nom d\'affichage',
    'onboarding.displayName.placeholder': 'Votre nom complet',
    'onboarding.bio': 'Biographie',
    'onboarding.bio.placeholder': 'Parlez-nous de vous...',
    'onboarding.complete': 'Terminer la configuration',

    // Dashboard
    'dashboard.title': 'Tableau de bord',
    'dashboard.welcome': 'Bienvenue, {name}',
    'dashboard.stats.totalLinks': 'Total des liens',
    'dashboard.stats.totalClicks': 'Total des clics',
    'dashboard.stats.thisMonth': 'Ce mois-ci',
    'dashboard.stats.conversionRate': 'Taux de conversion',
    'dashboard.quickActions': 'Actions rapides',
    'dashboard.addLink': 'Ajouter un lien',
    'dashboard.editProfile': 'Modifier le profil',
    'dashboard.viewPage': 'Voir ma page',
    'dashboard.recentActivity': 'Activité récente',
    'dashboard.noActivity': 'Aucune activité récente',

    // Links
    'links.title': 'Mes liens',
    'links.add': 'Ajouter un lien',
    'links.edit': 'Modifier le lien',
    'links.delete': 'Supprimer le lien',
    'links.reorder': 'Réorganiser les liens',
    'links.form.title': 'Titre du lien',
    'links.form.title.placeholder': 'Mon site web',
    'links.form.url': 'URL',
    'links.form.url.placeholder': 'https://example.com',
    'links.form.description': 'Description',
    'links.form.description.placeholder': 'Description optionnelle',
    'links.form.icon': 'Icône',
    'links.form.lygos': 'Lien de paiement Lygos',
    'links.form.lygos.amount': 'Montant',
    'links.form.lygos.currency': 'Devise',
    'links.form.lygos.description': 'Description du paiement',
    'links.clicks': '{count} clics',
    'links.noLinks': 'Aucun lien ajouté',
    'links.addFirst': 'Ajoutez votre premier lien',

    // Profile
    'profile.title': 'Mon profil',
    'profile.edit': 'Modifier le profil',
    'profile.avatar': 'Photo de profil',
    'profile.username': 'Nom d\'utilisateur',
    'profile.displayName': 'Nom d\'affichage',
    'profile.bio': 'Biographie',
    'profile.email': 'Adresse e-mail',
    'profile.publicUrl': 'URL publique',
    'profile.copyUrl': 'Copier l\'URL',
    'profile.urlCopied': 'URL copiée dans le presse-papiers',

    // Themes
    'themes.title': 'Thèmes',
    'themes.current': 'Thème actuel',
    'themes.preview': 'Aperçu',
    'themes.apply': 'Appliquer',
    'themes.customize': 'Personnaliser',
    'themes.custom': 'Thème personnalisé',
    'themes.colors': 'Couleurs',
    'themes.primaryColor': 'Couleur principale',
    'themes.secondaryColor': 'Couleur secondaire',
    'themes.backgroundColor': 'Couleur de fond',
    'themes.textColor': 'Couleur du texte',
    'themes.accentColor': 'Couleur d\'accent',
    'themes.typography': 'Typographie',
    'themes.fontFamily': 'Police',
    'themes.layout': 'Mise en page',
    'themes.borderRadius': 'Rayon des bordures',
    'themes.spacing': 'Espacement',
    'themes.buttonStyle': 'Style des boutons',
    'themes.cardStyle': 'Style des cartes',

    // Lygos
    'lygos.title': 'Configuration Lygos',
    'lygos.apiKey': 'Clé API Lygos',
    'lygos.apiKey.placeholder': 'Votre clé API Lygos',
    'lygos.apiKey.help': 'Obtenez votre clé API sur le tableau de bord Lygos',
    'lygos.validate': 'Valider la clé',
    'lygos.status.valid': 'Clé API valide',
    'lygos.status.invalid': 'Clé API invalide',
    'lygos.account': 'Compte Lygos',
    'lygos.balance': 'Solde',
    'lygos.currency': 'Devise',
    'lygos.payments': 'Paiements',
    'lygos.createPayment': 'Créer un lien de paiement',
    'lygos.amount': 'Montant',
    'lygos.description': 'Description',
    'lygos.paymentUrl': 'URL de paiement',

    // Settings
    'settings.title': 'Paramètres',
    'settings.general': 'Général',
    'settings.account': 'Compte',
    'settings.security': 'Sécurité',
    'settings.notifications': 'Notifications',
    'settings.language': 'Langue',
    'settings.theme': 'Thème',
    'settings.privacy': 'Confidentialité',
    'settings.deleteAccount': 'Supprimer le compte',
    'settings.deleteAccount.warning': 'Cette action est irréversible',

    // Public page
    'public.visitWebsite': 'Visiter le site',
    'public.sendMessage': 'Envoyer un message',
    'public.makePayment': 'Effectuer un paiement',
    'public.poweredBy': 'Propulsé par EsayLink',
    'public.createYours': 'Créez le vôtre',

    // Errors
    'error.generic': 'Une erreur est survenue',
    'error.network': 'Erreur de connexion',
    'error.unauthorized': 'Non autorisé',
    'error.forbidden': 'Accès interdit',
    'error.notFound': 'Page non trouvée',
    'error.validation': 'Erreur de validation',
    'error.server': 'Erreur du serveur',
    'error.email.invalid': 'Adresse e-mail invalide',
    'error.password.weak': 'Mot de passe trop faible',
    'error.username.taken': 'Nom d\'utilisateur déjà pris',
    'error.username.invalid': 'Nom d\'utilisateur invalide',
    'error.url.invalid': 'URL invalide',

    // Success messages
    'success.saved': 'Enregistré avec succès',
    'success.created': 'Créé avec succès',
    'success.updated': 'Mis à jour avec succès',
    'success.deleted': 'Supprimé avec succès',
    'success.copied': 'Copié dans le presse-papiers',
    'success.sent': 'Envoyé avec succès',

    // Home page
    'home.hero.title': 'Un lien pour tous vos contenus',
    'home.hero.subtitle': 'Créez une page unique pour partager tous vos liens importants avec votre audience.',
    'home.hero.cta': 'Commencer gratuitement',
    'home.hero.demo': 'Voir la démo',
    'home.features.title': 'Pourquoi choisir EsayLink ?',
    'home.features.unlimited.title': 'Liens illimités',
    'home.features.unlimited.description': 'Ajoutez autant de liens que vous voulez, sans restriction.',
    'home.features.mobile.title': 'Optimisé mobile',
    'home.features.mobile.description': 'Votre page s\'adapte parfaitement à tous les écrans.',
    'home.features.lygos.title': 'Intégration Lygos',
    'home.features.lygos.description': 'Recevez des paiements directement via vos liens.',
    'home.cta.title': 'Prêt à commencer ?',
    'home.cta.subtitle': 'Rejoignez des milliers d\'utilisateurs qui font confiance à EsayLink.',
    'home.cta.button': 'Créer mon compte',
    'home.footer.product': 'Produit',
    'home.footer.company': 'Entreprise',
    'home.footer.support': 'Support',
    'home.footer.legal': 'Légal'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.profile': 'Profile',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',
    'nav.login': 'Login',
    'nav.register': 'Register',

    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.add': 'Add',
    'common.create': 'Create',
    'common.update': 'Update',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.warning': 'Warning',
    'common.info': 'Information',
    'common.confirm': 'Confirm',
    'common.close': 'Close',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.finish': 'Finish',
    'common.optional': 'Optional',
    'common.required': 'Required',
    'common.yes': 'Yes',
    'common.no': 'No',

    // Authentication
    'auth.login.title': 'Sign in to EsayLink',
    'auth.login.subtitle': 'Sign in to your account',
    'auth.login.email': 'Email address',
    'auth.login.password': 'Password',
    'auth.login.submit': 'Sign in',
    'auth.login.forgot': 'Forgot password?',
    'auth.login.noAccount': 'Don\'t have an account?',
    'auth.login.signUp': 'Sign up',
    'auth.register.title': 'Create EsayLink account',
    'auth.register.subtitle': 'Join thousands of users',
    'auth.register.email': 'Email address',
    'auth.register.password': 'Password',
    'auth.register.confirmPassword': 'Confirm password',
    'auth.register.username': 'Username',
    'auth.register.displayName': 'Display name',
    'auth.register.submit': 'Create account',
    'auth.register.hasAccount': 'Already have an account?',
    'auth.register.signIn': 'Sign in',
    'auth.register.terms': 'By creating an account, you agree to our',
    'auth.register.termsLink': 'Terms of Service',
    'auth.register.privacy': 'and our',
    'auth.register.privacyLink': 'Privacy Policy',
    'auth.verify.title': 'Verify your email',
    'auth.verify.message': 'We sent a verification link to',
    'auth.verify.resend': 'Resend email',
    'auth.verify.resent': 'Verification email resent',

    // Onboarding
    'onboarding.title': 'Set up your profile',
    'onboarding.subtitle': 'Customize your link page',
    'onboarding.step1': 'Basic information',
    'onboarding.step2': 'Customization',
    'onboarding.username': 'Username',
    'onboarding.username.placeholder': 'your-username',
    'onboarding.username.help': 'Your URL will be: esaylink.com/your-username',
    'onboarding.displayName': 'Display name',
    'onboarding.displayName.placeholder': 'Your full name',
    'onboarding.bio': 'Bio',
    'onboarding.bio.placeholder': 'Tell us about yourself...',
    'onboarding.complete': 'Complete setup',

    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.welcome': 'Welcome, {name}',
    'dashboard.stats.totalLinks': 'Total links',
    'dashboard.stats.totalClicks': 'Total clicks',
    'dashboard.stats.thisMonth': 'This month',
    'dashboard.stats.conversionRate': 'Conversion rate',
    'dashboard.quickActions': 'Quick actions',
    'dashboard.addLink': 'Add link',
    'dashboard.editProfile': 'Edit profile',
    'dashboard.viewPage': 'View my page',
    'dashboard.recentActivity': 'Recent activity',
    'dashboard.noActivity': 'No recent activity',

    // Links
    'links.title': 'My links',
    'links.add': 'Add link',
    'links.edit': 'Edit link',
    'links.delete': 'Delete link',
    'links.reorder': 'Reorder links',
    'links.form.title': 'Link title',
    'links.form.title.placeholder': 'My website',
    'links.form.url': 'URL',
    'links.form.url.placeholder': 'https://example.com',
    'links.form.description': 'Description',
    'links.form.description.placeholder': 'Optional description',
    'links.form.icon': 'Icon',
    'links.form.lygos': 'Lygos payment link',
    'links.form.lygos.amount': 'Amount',
    'links.form.lygos.currency': 'Currency',
    'links.form.lygos.description': 'Payment description',
    'links.clicks': '{count} clicks',
    'links.noLinks': 'No links added',
    'links.addFirst': 'Add your first link',

    // Profile
    'profile.title': 'My profile',
    'profile.edit': 'Edit profile',
    'profile.avatar': 'Profile picture',
    'profile.username': 'Username',
    'profile.displayName': 'Display name',
    'profile.bio': 'Bio',
    'profile.email': 'Email address',
    'profile.publicUrl': 'Public URL',
    'profile.copyUrl': 'Copy URL',
    'profile.urlCopied': 'URL copied to clipboard',

    // Themes
    'themes.title': 'Themes',
    'themes.current': 'Current theme',
    'themes.preview': 'Preview',
    'themes.apply': 'Apply',
    'themes.customize': 'Customize',
    'themes.custom': 'Custom theme',
    'themes.colors': 'Colors',
    'themes.primaryColor': 'Primary color',
    'themes.secondaryColor': 'Secondary color',
    'themes.backgroundColor': 'Background color',
    'themes.textColor': 'Text color',
    'themes.accentColor': 'Accent color',
    'themes.typography': 'Typography',
    'themes.fontFamily': 'Font family',
    'themes.layout': 'Layout',
    'themes.borderRadius': 'Border radius',
    'themes.spacing': 'Spacing',
    'themes.buttonStyle': 'Button style',
    'themes.cardStyle': 'Card style',

    // Lygos
    'lygos.title': 'Lygos Configuration',
    'lygos.apiKey': 'Lygos API Key',
    'lygos.apiKey.placeholder': 'Your Lygos API key',
    'lygos.apiKey.help': 'Get your API key from Lygos dashboard',
    'lygos.validate': 'Validate key',
    'lygos.status.valid': 'Valid API key',
    'lygos.status.invalid': 'Invalid API key',
    'lygos.account': 'Lygos Account',
    'lygos.balance': 'Balance',
    'lygos.currency': 'Currency',
    'lygos.payments': 'Payments',
    'lygos.createPayment': 'Create payment link',
    'lygos.amount': 'Amount',
    'lygos.description': 'Description',
    'lygos.paymentUrl': 'Payment URL',

    // Settings
    'settings.title': 'Settings',
    'settings.general': 'General',
    'settings.account': 'Account',
    'settings.security': 'Security',
    'settings.notifications': 'Notifications',
    'settings.language': 'Language',
    'settings.theme': 'Theme',
    'settings.privacy': 'Privacy',
    'settings.deleteAccount': 'Delete account',
    'settings.deleteAccount.warning': 'This action is irreversible',

    // Public page
    'public.visitWebsite': 'Visit website',
    'public.sendMessage': 'Send message',
    'public.makePayment': 'Make payment',
    'public.poweredBy': 'Powered by EsayLink',
    'public.createYours': 'Create yours',

    // Errors
    'error.generic': 'An error occurred',
    'error.network': 'Network error',
    'error.unauthorized': 'Unauthorized',
    'error.forbidden': 'Access forbidden',
    'error.notFound': 'Page not found',
    'error.validation': 'Validation error',
    'error.server': 'Server error',
    'error.email.invalid': 'Invalid email address',
    'error.password.weak': 'Password too weak',
    'error.username.taken': 'Username already taken',
    'error.username.invalid': 'Invalid username',
    'error.url.invalid': 'Invalid URL',

    // Success messages
    'success.saved': 'Successfully saved',
    'success.created': 'Successfully created',
    'success.updated': 'Successfully updated',
    'success.deleted': 'Successfully deleted',
    'success.copied': 'Copied to clipboard',
    'success.sent': 'Successfully sent',

    // Home page
    'home.hero.title': 'One link for all your content',
    'home.hero.subtitle': 'Create a single page to share all your important links with your audience.',
    'home.hero.cta': 'Get started for free',
    'home.hero.demo': 'View demo',
    'home.features.title': 'Why choose EsayLink?',
    'home.features.unlimited.title': 'Unlimited links',
    'home.features.unlimited.description': 'Add as many links as you want, without restrictions.',
    'home.features.mobile.title': 'Mobile optimized',
    'home.features.mobile.description': 'Your page adapts perfectly to all screen sizes.',
    'home.features.lygos.title': 'Lygos Integration',
    'home.features.lygos.description': 'Receive payments directly through your links.',
    'home.cta.title': 'Ready to get started?',
    'home.cta.subtitle': 'Join thousands of users who trust EsayLink.',
    'home.cta.button': 'Create my account',
    'home.footer.product': 'Product',
    'home.footer.company': 'Company',
    'home.footer.support': 'Support',
    'home.footer.legal': 'Legal'
  }
};

// Language detection and management
export const i18nUtils = {
  // Get browser language
  getBrowserLanguage(): Language {
    const browserLang = navigator.language.split('-')[0];
    return (browserLang === 'fr' || browserLang === 'en') ? browserLang as Language : 'fr';
  },

  // Get stored language preference
  getStoredLanguage(): Language | null {
    const stored = localStorage.getItem('esaylink-language');
    return (stored === 'fr' || stored === 'en') ? stored as Language : null;
  },

  // Set language preference
  setLanguage(language: Language): void {
    localStorage.setItem('esaylink-language', language);
    document.documentElement.lang = language;
  },

  // Get current language
  getCurrentLanguage(): Language {
    return this.getStoredLanguage() || this.getBrowserLanguage();
  },

  // Get translation
  t(key: TranslationKey, params?: Record<string, string | number>): string {
    const language = this.getCurrentLanguage();
    const translation = translations[language][key] || translations.fr[key] || key;

    // Replace parameters in translation
    if (params) {
      return Object.entries(params).reduce(
        (text, [param, value]) => text.replace(`{${param}}`, String(value)),
        translation
      );
    }

    return translation;
  },

  // Get all translations for a language
  getTranslations(language: Language): Record<string, string> {
    return translations[language];
  },

  // Check if translation exists
  hasTranslation(key: string, language?: Language): boolean {
    const lang = language || this.getCurrentLanguage();
    return key in translations[lang];
  },

  // Get available languages
  getAvailableLanguages(): Array<{ code: Language; name: string; nativeName: string }> {
    return [
      { code: 'fr', name: 'French', nativeName: 'Français' },
      { code: 'en', name: 'English', nativeName: 'English' }
    ];
  },

  // Format date according to language
  formatDate(date: Date | string, language?: Language): string {
    const lang = language || this.getCurrentLanguage();
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };

    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', options).format(dateObj);
  },

  // Format time according to language
  formatTime(date: Date | string, language?: Language): string {
    const lang = language || this.getCurrentLanguage();
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit'
    };

    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', options).format(dateObj);
  },

  // Format number according to language
  formatNumber(number: number, language?: Language): string {
    const lang = language || this.getCurrentLanguage();
    return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(number);
  },

  // Format currency according to language
  formatCurrency(amount: number, currency: string = 'XOF', language?: Language): string {
    const lang = language || this.getCurrentLanguage();
    
    try {
      return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
      }).format(amount);
    } catch {
      // Fallback for unsupported currencies
      return `${this.formatNumber(amount, language)} ${currency}`;
    }
  },

  // Get relative time (e.g., "2 hours ago")
  getRelativeTime(date: Date | string, language?: Language): string {
    const lang = language || this.getCurrentLanguage();
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60
    };

    for (const [unit, seconds] of Object.entries(intervals)) {
      const interval = Math.floor(diffInSeconds / seconds);
      if (interval >= 1) {
        try {
          const rtf = new Intl.RelativeTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
            numeric: 'auto'
          });
          return rtf.format(-interval, unit as Intl.RelativeTimeFormatUnit);
        } catch {
          // Fallback for older browsers
          const unitName = lang === 'fr' ? 
            { year: 'an', month: 'mois', week: 'semaine', day: 'jour', hour: 'heure', minute: 'minute' } :
            { year: 'year', month: 'month', week: 'week', day: 'day', hour: 'hour', minute: 'minute' };
          
          const suffix = lang === 'fr' ? 
            (interval === 1 ? ` ${unitName[unit as keyof typeof unitName]}` : ` ${unitName[unit as keyof typeof unitName]}s`) :
            (interval === 1 ? ` ${unitName[unit as keyof typeof unitName]} ago` : ` ${unitName[unit as keyof typeof unitName]}s ago`);
          
          return `${interval}${suffix}`;
        }
      }
    }

    return lang === 'fr' ? 'À l\'instant' : 'Just now';
  },

  // Pluralize text based on count
  pluralize(count: number, singular: string, plural?: string, language?: Language): string {
    const lang = language || this.getCurrentLanguage();
    
    if (count === 1) {
      return `${count} ${singular}`;
    }
    
    if (plural) {
      return `${count} ${plural}`;
    }
    
    // Simple pluralization rules
    if (lang === 'fr') {
      return `${count} ${singular}s`;
    } else {
      return `${count} ${singular}s`;
    }
  },

  // Get text direction for language
  getTextDirection(language?: Language): 'ltr' | 'rtl' {
    // French and English are both LTR
    return 'ltr';
  },

  // Initialize i18n
  init(): void {
    const language = this.getCurrentLanguage();
    this.setLanguage(language);
  }
};

// Export translation function for convenience
export const t = i18nUtils.t.bind(i18nUtils);

export default i18nUtils;