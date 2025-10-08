// Theme management utilities
import type { Theme, ThemeConfig } from '../types';

// Default theme configurations
export const defaultThemes: Theme[] = [
  {
    id: 'modern-blue',
    name: 'Bleu Moderne',
    description: 'Un thème élégant avec des tons bleus',
    is_default: true,
    config: {
      primaryColor: '#3B82F6',
      secondaryColor: '#1E40AF',
      backgroundColor: '#F8FAFC',
      textColor: '#1F2937',
      accentColor: '#10B981',
      borderRadius: '12px',
      fontFamily: 'Inter',
      buttonStyle: 'rounded',
      cardStyle: 'elevated',
      spacing: 'comfortable'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'warm-orange',
    name: 'Orange Chaleureux',
    description: 'Des couleurs chaudes et accueillantes',
    is_default: true,
    config: {
      primaryColor: '#F97316',
      secondaryColor: '#EA580C',
      backgroundColor: '#FFF7ED',
      textColor: '#1C1917',
      accentColor: '#EF4444',
      borderRadius: '8px',
      fontFamily: 'Inter',
      buttonStyle: 'rounded',
      cardStyle: 'flat',
      spacing: 'comfortable'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'elegant-purple',
    name: 'Violet Élégant',
    description: 'Sophistication avec des nuances violettes',
    is_default: true,
    config: {
      primaryColor: '#8B5CF6',
      secondaryColor: '#7C3AED',
      backgroundColor: '#FAFAF9',
      textColor: '#18181B',
      accentColor: '#F59E0B',
      borderRadius: '16px',
      fontFamily: 'Inter',
      buttonStyle: 'pill',
      cardStyle: 'elevated',
      spacing: 'spacious'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'nature-green',
    name: 'Vert Nature',
    description: 'Inspiré par la nature et la croissance',
    is_default: true,
    config: {
      primaryColor: '#059669',
      secondaryColor: '#047857',
      backgroundColor: '#F0FDF4',
      textColor: '#14532D',
      accentColor: '#DC2626',
      borderRadius: '10px',
      fontFamily: 'Inter',
      buttonStyle: 'rounded',
      cardStyle: 'outlined',
      spacing: 'comfortable'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'minimalist-gray',
    name: 'Gris Minimaliste',
    description: 'Design épuré et professionnel',
    is_default: true,
    config: {
      primaryColor: '#6B7280',
      secondaryColor: '#4B5563',
      backgroundColor: '#FFFFFF',
      textColor: '#111827',
      accentColor: '#3B82F6',
      borderRadius: '6px',
      fontFamily: 'Inter',
      buttonStyle: 'square',
      cardStyle: 'flat',
      spacing: 'compact'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'sunset-gradient',
    name: 'Dégradé Coucher de Soleil',
    description: 'Couleurs chaudes du coucher de soleil',
    is_default: true,
    config: {
      primaryColor: '#F59E0B',
      secondaryColor: '#D97706',
      backgroundColor: '#FFFBEB',
      textColor: '#92400E',
      accentColor: '#EF4444',
      borderRadius: '14px',
      fontFamily: 'Inter',
      buttonStyle: 'rounded',
      cardStyle: 'gradient',
      spacing: 'comfortable'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

// Color palette options
export const colorPalettes = {
  blues: [
    '#3B82F6', '#1E40AF', '#1D4ED8', '#2563EB', '#60A5FA',
    '#93C5FD', '#DBEAFE', '#EFF6FF'
  ],
  greens: [
    '#059669', '#047857', '#065F46', '#10B981', '#34D399',
    '#6EE7B7', '#A7F3D0', '#D1FAE5'
  ],
  purples: [
    '#8B5CF6', '#7C3AED', '#6D28D9', '#A78BFA', '#C4B5FD',
    '#DDD6FE', '#EDE9FE', '#F5F3FF'
  ],
  oranges: [
    '#F97316', '#EA580C', '#C2410C', '#FB923C', '#FDBA74',
    '#FED7AA', '#FFEDD5', '#FFF7ED'
  ],
  reds: [
    '#EF4444', '#DC2626', '#B91C1C', '#F87171', '#FCA5A5',
    '#FECACA', '#FEE2E2', '#FEF2F2'
  ],
  grays: [
    '#6B7280', '#4B5563', '#374151', '#9CA3AF', '#D1D5DB',
    '#E5E7EB', '#F3F4F6', '#F9FAFB'
  ]
};

// Font options
export const fontOptions = [
  { value: 'Inter', label: 'Inter', category: 'Sans-serif' },
  { value: 'Roboto', label: 'Roboto', category: 'Sans-serif' },
  { value: 'Open Sans', label: 'Open Sans', category: 'Sans-serif' },
  { value: 'Lato', label: 'Lato', category: 'Sans-serif' },
  { value: 'Montserrat', label: 'Montserrat', category: 'Sans-serif' },
  { value: 'Poppins', label: 'Poppins', category: 'Sans-serif' },
  { value: 'Source Sans Pro', label: 'Source Sans Pro', category: 'Sans-serif' },
  { value: 'Nunito', label: 'Nunito', category: 'Sans-serif' },
  { value: 'Playfair Display', label: 'Playfair Display', category: 'Serif' },
  { value: 'Merriweather', label: 'Merriweather', category: 'Serif' },
  { value: 'Lora', label: 'Lora', category: 'Serif' },
  { value: 'Crimson Text', label: 'Crimson Text', category: 'Serif' }
];

// Theme utilities
export const themeUtils = {
  // Apply theme to CSS variables
  applyTheme(theme: Theme): void {
    const root = document.documentElement;
    const config = theme.config;

    // Set CSS custom properties
    root.style.setProperty('--color-primary', config.primaryColor);
    root.style.setProperty('--color-secondary', config.secondaryColor);
    root.style.setProperty('--color-background', config.backgroundColor);
    root.style.setProperty('--color-text', config.textColor);
    root.style.setProperty('--color-accent', config.accentColor);
    root.style.setProperty('--border-radius', config.borderRadius);
    root.style.setProperty('--font-family', config.fontFamily);

    // Apply spacing
    const spacingValues = {
      compact: '0.5rem',
      comfortable: '1rem',
      spacious: '1.5rem'
    };
    root.style.setProperty('--spacing', spacingValues[config.spacing] || spacingValues.comfortable);

    // Store theme preference
    localStorage.setItem('esaylink-theme', theme.id);
  },

  // Get theme from storage
  getStoredTheme(): string | null {
    return localStorage.getItem('esaylink-theme');
  },

  // Generate CSS for theme preview
  generatePreviewCSS(config: ThemeConfig): string {
    return `
      .theme-preview {
        --color-primary: ${config.primaryColor};
        --color-secondary: ${config.secondaryColor};
        --color-background: ${config.backgroundColor};
        --color-text: ${config.textColor};
        --color-accent: ${config.accentColor};
        --border-radius: ${config.borderRadius};
        --font-family: ${config.fontFamily};
      }
    `;
  },

  // Validate theme configuration
  validateThemeConfig(config: Partial<ThemeConfig>): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    // Validate colors (hex format)
    const colorFields = ['primaryColor', 'secondaryColor', 'backgroundColor', 'textColor', 'accentColor'];
    const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

    colorFields.forEach(field => {
      const color = config[field as keyof ThemeConfig];
      if (color && !hexColorRegex.test(color as string)) {
        errors.push(`${field} doit être une couleur hexadécimale valide`);
      }
    });

    // Validate border radius
    if (config.borderRadius) {
      const borderRadiusRegex = /^\d+(px|rem|em|%)$/;
      if (!borderRadiusRegex.test(config.borderRadius)) {
        errors.push('borderRadius doit être une valeur CSS valide (ex: 8px, 1rem)');
      }
    }

    // Validate font family
    if (config.fontFamily) {
      const validFonts = fontOptions.map(f => f.value);
      if (!validFonts.includes(config.fontFamily)) {
        errors.push('fontFamily doit être une police supportée');
      }
    }

    // Validate button style
    if (config.buttonStyle) {
      const validButtonStyles = ['square', 'rounded', 'pill'];
      if (!validButtonStyles.includes(config.buttonStyle)) {
        errors.push('buttonStyle doit être: square, rounded, ou pill');
      }
    }

    // Validate card style
    if (config.cardStyle) {
      const validCardStyles = ['flat', 'elevated', 'outlined', 'gradient'];
      if (!validCardStyles.includes(config.cardStyle)) {
        errors.push('cardStyle doit être: flat, elevated, outlined, ou gradient');
      }
    }

    // Validate spacing
    if (config.spacing) {
      const validSpacing = ['compact', 'comfortable', 'spacious'];
      if (!validSpacing.includes(config.spacing)) {
        errors.push('spacing doit être: compact, comfortable, ou spacious');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Generate color variations
  generateColorVariations(baseColor: string): {
    lighter: string;
    light: string;
    base: string;
    dark: string;
    darker: string;
  } {
    // This is a simplified implementation
    // In a real app, you'd use a proper color manipulation library
    const hex = baseColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    const lighten = (amount: number) => {
      const newR = Math.min(255, Math.floor(r + (255 - r) * amount));
      const newG = Math.min(255, Math.floor(g + (255 - g) * amount));
      const newB = Math.min(255, Math.floor(b + (255 - b) * amount));
      return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    };

    const darken = (amount: number) => {
      const newR = Math.max(0, Math.floor(r * (1 - amount)));
      const newG = Math.max(0, Math.floor(g * (1 - amount)));
      const newB = Math.max(0, Math.floor(b * (1 - amount)));
      return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    };

    return {
      lighter: lighten(0.4),
      light: lighten(0.2),
      base: baseColor,
      dark: darken(0.2),
      darker: darken(0.4)
    };
  },

  // Check color contrast
  checkColorContrast(foreground: string, background: string): {
    ratio: number;
    isAccessible: boolean;
    level: 'AA' | 'AAA' | 'fail';
  } {
    // Simplified contrast calculation
    // In production, use a proper contrast calculation library
    const getLuminance = (hex: string) => {
      const rgb = hex.replace('#', '').match(/.{2}/g);
      if (!rgb) return 0;
      
      const [r, g, b] = rgb.map(x => {
        const val = parseInt(x, 16) / 255;
        return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
      });
      
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const l1 = getLuminance(foreground);
    const l2 = getLuminance(background);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

    return {
      ratio,
      isAccessible: ratio >= 4.5,
      level: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'fail'
    };
  },

  // Create custom theme
  createCustomTheme(name: string, config: ThemeConfig): Theme {
    return {
      id: `custom-${Date.now()}`,
      name,
      description: 'Thème personnalisé',
      is_default: false,
      config,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  },

  // Get theme by ID
  getThemeById(themeId: string): Theme | undefined {
    return defaultThemes.find(theme => theme.id === themeId);
  },

  // Get all available themes
  getAllThemes(): Theme[] {
    return [...defaultThemes];
  },

  // Export theme configuration
  exportTheme(theme: Theme): string {
    return JSON.stringify({
      name: theme.name,
      description: theme.description,
      config: theme.config
    }, null, 2);
  },

  // Import theme configuration
  importTheme(themeData: string): {
    success: boolean;
    theme?: Theme;
    error?: string;
  } {
    try {
      const parsed = JSON.parse(themeData);
      
      if (!parsed.name || !parsed.config) {
        return {
          success: false,
          error: 'Format de thème invalide'
        };
      }

      const validation = this.validateThemeConfig(parsed.config);
      if (!validation.isValid) {
        return {
          success: false,
          error: `Configuration invalide: ${validation.errors.join(', ')}`
        };
      }

      const theme = this.createCustomTheme(parsed.name, parsed.config);
      if (parsed.description) {
        theme.description = parsed.description;
      }

      return {
        success: true,
        theme
      };
    } catch {
      return {
        success: false,
        error: 'Format JSON invalide'
      };
    }
  }
};

export default themeUtils;