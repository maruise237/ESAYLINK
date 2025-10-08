export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          username: string
          display_name: string | null
          bio: string | null
          avatar_url: string | null
          theme_id: string | null
          custom_domain: string | null
          lygos_api_key: string | null
          lygos_test_mode: boolean | null
          language: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          username: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          theme_id?: string | null
          custom_domain?: string | null
          lygos_api_key?: string | null
          lygos_test_mode?: boolean | null
          language?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          username?: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          theme_id?: string | null
          custom_domain?: string | null
          lygos_api_key?: string | null
          lygos_test_mode?: boolean | null
          language?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      links: {
        Row: {
          id: string
          profile_id: string
          title: string
          url: string
          description: string | null
          icon_name: string | null
          is_active: boolean
          is_lygos_payment: boolean
          lygos_config: Json | null
          position: number
          click_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          profile_id: string
          title: string
          url: string
          description?: string | null
          icon_name?: string | null
          is_active?: boolean
          is_lygos_payment?: boolean
          lygos_config?: Json | null
          position: number
          click_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          profile_id?: string
          title?: string
          url?: string
          description?: string | null
          icon_name?: string | null
          is_active?: boolean
          is_lygos_payment?: boolean
          lygos_config?: Json | null
          position?: number
          click_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      themes: {
        Row: {
          id: string
          name: string
          display_name: string
          description: string | null
          config: Json
          is_premium: boolean
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          display_name: string
          description?: string | null
          config: Json
          is_premium?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          display_name?: string
          description?: string | null
          config?: Json
          is_premium?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      link_clicks: {
        Row: {
          id: string
          link_id: string
          profile_id: string
          clicked_at: string
          ip_address: string | null
          user_agent: string | null
          referrer: string | null
          country: string | null
          city: string | null
        }
        Insert: {
          id?: string
          link_id: string
          profile_id: string
          clicked_at?: string
          ip_address?: string | null
          user_agent?: string | null
          referrer?: string | null
          country?: string | null
          city?: string | null
        }
        Update: {
          id?: string
          link_id?: string
          profile_id?: string
          clicked_at?: string
          ip_address?: string | null
          user_agent?: string | null
          referrer?: string | null
          country?: string | null
          city?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}