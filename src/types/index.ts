import { Database } from './database'

// Database types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Link = Database['public']['Tables']['links']['Row']
export type Theme = Database['public']['Tables']['themes']['Row']
export type LinkClick = Database['public']['Tables']['link_clicks']['Row']

// Insert types
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type LinkInsert = Database['public']['Tables']['links']['Insert']
export type ThemeInsert = Database['public']['Tables']['themes']['Insert']
export type LinkClickInsert = Database['public']['Tables']['link_clicks']['Insert']

// Update types
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']
export type LinkUpdate = Database['public']['Tables']['links']['Update']
export type ThemeUpdate = Database['public']['Tables']['themes']['Update']

// Link types
export type LinkType = 'standard' | 'lygos' | 'social' | 'custom'

// Lygos configuration
export interface LygosConfig {
  amount?: number
  currency?: string
  description?: string
  webhook_url?: string
}

// Theme configuration
export interface ThemeConfig {
  colors: {
    primary: string
    secondary: string
    background: string
    text: string
    accent: string
  }
  fonts: {
    heading: string
    body: string
  }
  layout: {
    style: 'minimal' | 'card' | 'gradient' | 'modern'
    spacing: 'compact' | 'normal' | 'spacious'
    borderRadius: 'none' | 'small' | 'medium' | 'large'
  }
  animations: {
    enabled: boolean
    type: 'fade' | 'slide' | 'bounce' | 'none'
  }
}

// User profile with links
export interface ProfileWithLinks extends Profile {
  links: Link[]
  theme?: Theme
}

// User profile with links (alias for compatibility)
export interface UserProfileWithLinks extends Profile {
  links: Link[]
  theme?: Theme
}

// Link with click statistics
export interface LinkWithStats extends Link {
  total_clicks: number
  recent_clicks: LinkClick[]
}

// Dashboard statistics
export interface DashboardStats {
  totalLinks: number
  totalClicks: number
  activeLinks: number
  clicksToday?: number
  clicksThisWeek?: number
  clicksThisMonth?: number
  topLink?: Link | null
  conversionRate?: number
  recent_clicks?: LinkClick[]
  top_links?: LinkWithStats[]
  clicks_by_day?: { date: string; clicks: number }[]
}

// Form types
export interface LinkFormData {
  title: string
  url: string
  description?: string
  icon_name?: string
  is_lygos_payment?: boolean
  lygos_config?: LygosConfig
}

export interface ProfileFormData {
  username: string
  display_name?: string
  bio?: string
  avatar_url?: string
  theme_id?: string
  lygos_api_key?: string
}

// API response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Auth types
export interface AuthUser {
  id: string
  email: string
  username?: string
  display_name?: string
  avatar_url?: string
}

// Language types
export type Language = 'fr' | 'en'

// Social platform types
export type SocialPlatform = 
  | 'facebook'
  | 'instagram'
  | 'twitter'
  | 'linkedin'
  | 'youtube'
  | 'tiktok'
  | 'whatsapp'
  | 'telegram'
  | 'discord'
  | 'github'
  | 'website'
  | 'email'
  | 'phone'

// Icon mapping
export interface SocialIcon {
  platform: SocialPlatform
  icon: string
  color: string
  label: string
}

// Error types
export interface AppError {
  code: string
  message: string
  details?: any
}