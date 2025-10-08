// Validation utilities for the application

// Username validation
export const validateUsername = (username: string): { isValid: boolean; error?: string } => {
  if (!username) {
    return { isValid: false, error: 'Le nom d\'utilisateur est requis' };
  }

  if (username.length < 3) {
    return { isValid: false, error: 'Le nom d\'utilisateur doit contenir au moins 3 caractères' };
  }

  if (username.length > 30) {
    return { isValid: false, error: 'Le nom d\'utilisateur ne peut pas dépasser 30 caractères' };
  }

  // Only allow alphanumeric characters, underscores, and hyphens
  const usernameRegex = /^[a-zA-Z0-9_-]+$/;
  if (!usernameRegex.test(username)) {
    return { isValid: false, error: 'Le nom d\'utilisateur ne peut contenir que des lettres, chiffres, tirets et underscores' };
  }

  // Check for reserved usernames
  const reservedUsernames = [
    'admin', 'api', 'www', 'mail', 'ftp', 'localhost', 'root', 'support',
    'help', 'about', 'contact', 'privacy', 'terms', 'login', 'register',
    'signup', 'signin', 'auth', 'dashboard', 'profile', 'settings',
    'esaylink', 'lygos', 'payment', 'pay', 'donate', 'donation'
  ];

  if (reservedUsernames.includes(username.toLowerCase())) {
    return { isValid: false, error: 'Ce nom d\'utilisateur est réservé' };
  }

  return { isValid: true };
};

// Email validation
export const validateEmail = (email: string): { isValid: boolean; error?: string } => {
  if (!email) {
    return { isValid: false, error: 'L\'adresse email est requise' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Veuillez entrer une adresse email valide' };
  }

  return { isValid: true };
};

// Password validation
export const validatePassword = (password: string): { isValid: boolean; error?: string } => {
  if (!password) {
    return { isValid: false, error: 'Le mot de passe est requis' };
  }

  if (password.length < 8) {
    return { isValid: false, error: 'Le mot de passe doit contenir au moins 8 caractères' };
  }

  if (password.length > 128) {
    return { isValid: false, error: 'Le mot de passe ne peut pas dépasser 128 caractères' };
  }

  // Check for at least one uppercase, one lowercase, and one number
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);

  if (!hasUppercase || !hasLowercase || !hasNumber) {
    return { 
      isValid: false, 
      error: 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre' 
    };
  }

  return { isValid: true };
};

// Display name validation
export const validateDisplayName = (displayName: string): { isValid: boolean; error?: string } => {
  if (!displayName) {
    return { isValid: false, error: 'Le nom d\'affichage est requis' };
  }

  if (displayName.length < 2) {
    return { isValid: false, error: 'Le nom d\'affichage doit contenir au moins 2 caractères' };
  }

  if (displayName.length > 50) {
    return { isValid: false, error: 'Le nom d\'affichage ne peut pas dépasser 50 caractères' };
  }

  // Allow letters, numbers, spaces, and common punctuation
  const displayNameRegex = /^[a-zA-Z0-9\s\-_\.\,\!\?]+$/;
  if (!displayNameRegex.test(displayName)) {
    return { isValid: false, error: 'Le nom d\'affichage contient des caractères non autorisés' };
  }

  return { isValid: true };
};

// Bio validation
export const validateBio = (bio: string): { isValid: boolean; error?: string } => {
  if (bio && bio.length > 500) {
    return { isValid: false, error: 'La biographie ne peut pas dépasser 500 caractères' };
  }

  return { isValid: true };
};

// URL validation
export const validateUrl = (url: string): { isValid: boolean; error?: string } => {
  if (!url) {
    return { isValid: false, error: 'L\'URL est requise' };
  }

  try {
    const urlObj = new URL(url);
    
    // Check if protocol is http or https
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return { isValid: false, error: 'L\'URL doit commencer par http:// ou https://' };
    }

    return { isValid: true };
  } catch {
    return { isValid: false, error: 'Veuillez entrer une URL valide' };
  }
};

// Link title validation
export const validateLinkTitle = (title: string): { isValid: boolean; error?: string } => {
  if (!title) {
    return { isValid: false, error: 'Le titre du lien est requis' };
  }

  if (title.length < 1) {
    return { isValid: false, error: 'Le titre du lien ne peut pas être vide' };
  }

  if (title.length > 100) {
    return { isValid: false, error: 'Le titre du lien ne peut pas dépasser 100 caractères' };
  }

  return { isValid: true };
};

// Link description validation
export const validateLinkDescription = (description: string): { isValid: boolean; error?: string } => {
  if (description && description.length > 200) {
    return { isValid: false, error: 'La description ne peut pas dépasser 200 caractères' };
  }

  return { isValid: true };
};

// Lygos API key validation
export const validateLygosApiKey = (apiKey: string): { isValid: boolean; error?: string } => {
  if (!apiKey) {
    return { isValid: false, error: 'La clé API Lygos est requise' };
  }

  // Basic format validation for Lygos API key
  // This is a placeholder - adjust based on actual Lygos API key format
  if (apiKey.length < 10) {
    return { isValid: false, error: 'La clé API Lygos semble invalide (trop courte)' };
  }

  if (apiKey.length > 200) {
    return { isValid: false, error: 'La clé API Lygos semble invalide (trop longue)' };
  }

  return { isValid: true };
};

// Lygos payment amount validation
export const validateLygosAmount = (amount: string): { isValid: boolean; error?: string } => {
  if (!amount) {
    return { isValid: false, error: 'Le montant est requis' };
  }

  const numAmount = parseFloat(amount);
  
  if (isNaN(numAmount)) {
    return { isValid: false, error: 'Veuillez entrer un montant valide' };
  }

  if (numAmount <= 0) {
    return { isValid: false, error: 'Le montant doit être supérieur à 0' };
  }

  if (numAmount > 1000000) {
    return { isValid: false, error: 'Le montant ne peut pas dépasser 1,000,000' };
  }

  // Check for maximum 2 decimal places
  const decimalPlaces = (amount.split('.')[1] || '').length;
  if (decimalPlaces > 2) {
    return { isValid: false, error: 'Le montant ne peut avoir que 2 décimales maximum' };
  }

  return { isValid: true };
};

// Form validation helper
export const validateForm = (data: Record<string, any>, rules: Record<string, (value: any) => { isValid: boolean; error?: string }>): {
  isValid: boolean;
  errors: Record<string, string>;
} => {
  const errors: Record<string, string> = {};
  let isValid = true;

  for (const [field, validator] of Object.entries(rules)) {
    const result = validator(data[field]);
    if (!result.isValid) {
      errors[field] = result.error || 'Erreur de validation';
      isValid = false;
    }
  }

  return { isValid, errors };
};

// Sanitization utilities
export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  
  return input
    .trim()
    .replace(/[<>"'&]/g, (match) => {
      const entities: Record<string, string> = {
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '&': '&amp;'
      };
      return entities[match] || match;
    });
};

export const sanitizeUrl = (url: string): string => {
  if (!url) return '';
  
  // Remove any potential XSS attempts
  const cleaned = url.replace(/javascript:/gi, '').replace(/data:/gi, '');
  
  // Ensure it starts with http:// or https://
  if (!/^https?:\/\//i.test(cleaned)) {
    return `https://${cleaned}`;
  }
  
  return cleaned;
};

// Export all validators as a single object
export const validators = {
  username: validateUsername,
  email: validateEmail,
  password: validatePassword,
  displayName: validateDisplayName,
  bio: validateBio,
  url: validateUrl,
  linkTitle: validateLinkTitle,
  linkDescription: validateLinkDescription,
  lygosApiKey: validateLygosApiKey,
  lygosAmount: validateLygosAmount
};

export default validators;