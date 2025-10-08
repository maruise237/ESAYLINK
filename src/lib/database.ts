import { supabase } from './supabase';
import type { 
  Profile, 
  Link, 
  Theme, 
  LinkClick, 
  ProfileInsert, 
  ProfileUpdate,
  LinkInsert,
  LinkUpdate,
  DashboardStats,
  UserProfileWithLinks
} from '../types';

// Profile operations
export const profileService = {
  async getByUsername(username: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .eq('is_active', true)
      .single();

    if (error) {
      console.error('Error fetching profile by username:', error);
      return null;
    }

    return data;
  },

  async getById(id: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching profile by ID:', error);
      return null;
    }

    return data;
  },

  async create(profile: ProfileInsert): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .insert(profile)
      .select()
      .single();

    if (error) {
      console.error('Error creating profile:', error);
      return null;
    }

    return data;
  },

  async update(id: string, updates: ProfileUpdate): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating profile:', error);
      return null;
    }

    return data;
  },

  async checkUsernameAvailability(username: string, excludeId?: string): Promise<boolean> {
    let query = supabase
      .from('profiles')
      .select('id')
      .eq('username', username);

    if (excludeId) {
      query = query.neq('id', excludeId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error checking username availability:', error);
      return false;
    }

    return data.length === 0;
  },

  async getProfileByUsername(username: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .eq('is_active', true)
      .single();

    if (error) {
      console.error('Error fetching profile by username:', error);
      return null;
    }

    return data;
  },

  async getWithLinks(username: string): Promise<UserProfileWithLinks | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        links:links(
          id,
          title,
          url,
          description,
          icon_name,
          is_active,
          is_lygos_payment,
          lygos_config,
          position,
          click_count,
          created_at,
          updated_at
        )
      `)
      .eq('username', username)
      .eq('is_active', true)
      .eq('links.is_active', true)
      .order('position', { foreignTable: 'links' })
      .single();

    if (error) {
      console.error('Error fetching profile with links:', error);
      return null;
    }

    return data as UserProfileWithLinks;
  }
};

// Link operations
export const linkService = {
  async getByProfileId(profileId: string): Promise<Link[]> {
    const { data, error } = await supabase
      .from('links')
      .select('*')
      .eq('profile_id', profileId)
      .order('position');

    if (error) {
      console.error('Error fetching links:', error);
      return [];
    }

    return data;
  },

  async create(link: LinkInsert): Promise<Link | null> {
    // Get the next position
    const { data: maxPosition } = await supabase
      .from('links')
      .select('position')
      .eq('profile_id', link.profile_id)
      .order('position', { ascending: false })
      .limit(1)
      .single();

    const nextPosition = maxPosition ? maxPosition.position + 1 : 0;

    const { data, error } = await supabase
      .from('links')
      .insert({ ...link, position: nextPosition })
      .select()
      .single();

    if (error) {
      console.error('Error creating link:', error);
      return null;
    }

    return data;
  },

  async update(id: string, updates: LinkUpdate): Promise<Link | null> {
    const { data, error } = await supabase
      .from('links')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating link:', error);
      return null;
    }

    return data;
  },

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('links')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting link:', error);
      return false;
    }

    return true;
  },

  async reorder(profileId: string, linkIds: string[]): Promise<boolean> {
    try {
      const updates = linkIds.map((id, index) => ({
        id,
        position: index
      }));

      for (const update of updates) {
        const { error } = await supabase
          .from('links')
          .update({ position: update.position })
          .eq('id', update.id)
          .eq('profile_id', profileId);

        if (error) {
          console.error('Error reordering links:', error);
          return false;
        }
      }

      return true;
    } catch (error) {
      console.error('Error reordering links:', error);
      return false;
    }
  },

  async incrementClickCount(linkId: string): Promise<void> {
    const { error } = await supabase.rpc('increment_link_clicks', {
      link_uuid: linkId
    });

    if (error) {
      console.error('Error incrementing click count:', error);
    }
  },

  // Function used by dashboard and other pages
  async getLinksByUserId(userId: string): Promise<Link[]> {
    const { data, error } = await supabase
      .from('links')
      .select('*')
      .eq('profile_id', userId)
      .order('position');

    if (error) {
      console.error('Error fetching links by user ID:', error);
      return [];
    }

    return data || [];
  },

  // Function used by new link page
  async createLink(linkData: LinkInsert): Promise<Link | null> {
    // Get the next position for this user
    const { data: maxPositionData } = await supabase
      .from('links')
      .select('position')
      .eq('profile_id', linkData.profile_id)
      .order('position', { ascending: false })
      .limit(1);

    const nextPosition = maxPositionData && maxPositionData.length > 0 
      ? (maxPositionData[0].position || 0) + 1 
      : 0;

    const { data, error } = await supabase
      .from('links')
      .insert({
        ...linkData,
        position: nextPosition
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating link:', error);
      return null;
    }

    return data;
  },

  // Function used by edit link page
  async updateLink(linkId: string, updates: Partial<LinkUpdate>): Promise<Link | null> {
    const { data, error } = await supabase
      .from('links')
      .update(updates)
      .eq('id', linkId)
      .select()
      .single();

    if (error) {
      console.error('Error updating link:', error);
      return null;
    }

    return data;
  }
};

// Theme operations
export const themeService = {
  async getAll(): Promise<Theme[]> {
    const { data, error } = await supabase
      .from('themes')
      .select('*')
      .order('created_at');

    if (error) {
      console.error('Error fetching themes:', error);
      return [];
    }

    return data;
  },

  async getDefault(): Promise<Theme | null> {
    const { data, error } = await supabase
      .from('themes')
      .select('*')
      .eq('is_default', true)
      .single();

    if (error) {
      console.error('Error fetching default theme:', error);
      return null;
    }

    return data;
  },

  async getById(id: string): Promise<Theme | null> {
    const { data, error } = await supabase
      .from('themes')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching theme by ID:', error);
      return null;
    }

    return data;
  }
};

// Analytics operations
export const analyticsService = {
  async recordClick(linkId: string, profileId: string, metadata?: {
    ipAddress?: string;
    userAgent?: string;
    referrer?: string;
    country?: string;
    city?: string;
  }): Promise<void> {
    const clickData: Partial<LinkClick> = {
      link_id: linkId,
      profile_id: profileId,
      ip_address: metadata?.ipAddress,
      user_agent: metadata?.userAgent,
      referrer: metadata?.referrer,
      country: metadata?.country,
      city: metadata?.city
    };

    const { error } = await supabase
      .from('link_clicks')
      .insert(clickData);

    if (error) {
      console.error('Error recording click:', error);
    }

    // Also increment the link's click count
    await linkService.incrementClickCount(linkId);
  },

  async getUserStats(userId: string): Promise<DashboardStats | null> {
    const { data, error } = await supabase.rpc('get_user_stats', {
      profile_id: userId
    });

    if (error) {
      console.error('Error fetching user stats:', error);
      return null;
    }

    if (!data || data.length === 0) {
      return {
        totalLinks: 0,
        activeLinks: 0,
        totalClicks: 0,
        clicksToday: 0,
        clicksThisWeek: 0,
        clicksThisMonth: 0
      };
    }

    const stats = data[0];
    return {
      totalLinks: stats.total_links || 0,
      activeLinks: stats.active_links || 0,
      totalClicks: stats.total_clicks || 0,
      clicksToday: stats.clicks_today || 0,
      clicksThisWeek: stats.clicks_this_week || 0,
      clicksThisMonth: stats.clicks_this_month || 0
    };
  },

  async getLinkClicksHistory(profileId: string, days: number = 30): Promise<{
    date: string;
    clicks: number;
  }[]> {
    const { data, error } = await supabase
      .from('link_clicks')
      .select('clicked_at')
      .eq('profile_id', profileId)
      .gte('clicked_at', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString())
      .order('clicked_at');

    if (error) {
      console.error('Error fetching click history:', error);
      return [];
    }

    // Group clicks by date
    const clicksByDate: { [key: string]: number } = {};
    
    data.forEach(click => {
      const date = new Date(click.clicked_at).toISOString().split('T')[0];
      clicksByDate[date] = (clicksByDate[date] || 0) + 1;
    });

    // Convert to array format
    return Object.entries(clicksByDate).map(([date, clicks]) => ({
      date,
      clicks
    }));
  },

  // Function used by public profile page
  async recordLinkClick(linkId: string, metadata?: {
    userAgent?: string;
    referrer?: string;
    timestamp?: string;
  }): Promise<void> {
    try {
      // Get link info to get profile_id
      const { data: linkData, error: linkError } = await supabase
        .from('links')
        .select('profile_id')
        .eq('id', linkId)
        .single();

      if (linkError || !linkData) {
        console.error('Error fetching link for click recording:', linkError);
        return;
      }

      const clickData: Partial<LinkClick> = {
        link_id: linkId,
        profile_id: linkData.profile_id,
        user_agent: metadata?.userAgent,
        referrer: metadata?.referrer
      };

      const { error } = await supabase
        .from('link_clicks')
        .insert(clickData);

      if (error) {
        console.error('Error recording link click:', error);
      }

      // Also increment the link's click count
      await linkService.incrementClickCount(linkId);
    } catch (error) {
      console.error('Error in recordLinkClick:', error);
    }
  }
};

// Utility functions
export const dbUtils = {
  async testConnection(): Promise<boolean> {
    try {
      const { error } = await supabase.from('profiles').select('id').limit(1);
      return !error;
    } catch {
      return false;
    }
  },

  async getUserProfile(userId: string): Promise<Profile | null> {
    return profileService.getById(userId);
  },

  async createUserProfile(userId: string, profileData: Omit<ProfileInsert, 'id'>): Promise<Profile | null> {
    return profileService.create({ ...profileData, id: userId });
  }
};

export default {
  profileService,
  linkService,
  themeService,
  analyticsService,
  dbUtils
};