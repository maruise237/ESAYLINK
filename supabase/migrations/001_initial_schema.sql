-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  email TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  lygos_api_key TEXT, -- Encrypted Lygos API key
  theme_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT username_length CHECK (char_length(username) >= 3),
  CONSTRAINT username_format CHECK (username ~ '^[a-zA-Z0-9_-]+$'),
  CONSTRAINT bio_length CHECK (char_length(bio) <= 160)
);

-- Create themes table
CREATE TABLE IF NOT EXISTS themes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  is_default BOOLEAN DEFAULT false,
  is_premium BOOLEAN DEFAULT false,
  config JSONB NOT NULL DEFAULT '{}',
  preview_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create links table
CREATE TABLE IF NOT EXISTS links (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  icon_name TEXT,
  is_active BOOLEAN DEFAULT true,
  is_lygos_payment BOOLEAN DEFAULT false,
  lygos_config JSONB, -- Configuration for Lygos payment links
  position INTEGER NOT NULL DEFAULT 0,
  click_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT title_length CHECK (char_length(title) >= 1 AND char_length(title) <= 100),
  CONSTRAINT url_format CHECK (url ~ '^https?://.*'),
  CONSTRAINT description_length CHECK (char_length(description) <= 200)
);

-- Create link_clicks table for analytics
CREATE TABLE IF NOT EXISTS link_clicks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  link_id UUID REFERENCES links(id) ON DELETE CASCADE NOT NULL,
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  clicked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ip_address INET,
  user_agent TEXT,
  referrer TEXT,
  country TEXT,
  city TEXT
);

-- Create custom_themes table for user-created themes
CREATE TABLE IF NOT EXISTS custom_themes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  config JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add foreign key constraint for theme_id in profiles
ALTER TABLE profiles ADD CONSTRAINT fk_profiles_theme_id 
  FOREIGN KEY (theme_id) REFERENCES themes(id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_links_profile_id ON links(profile_id);
CREATE INDEX IF NOT EXISTS idx_links_position ON links(profile_id, position);
CREATE INDEX IF NOT EXISTS idx_links_active ON links(profile_id, is_active);
CREATE INDEX IF NOT EXISTS idx_link_clicks_link_id ON link_clicks(link_id);
CREATE INDEX IF NOT EXISTS idx_link_clicks_profile_id ON link_clicks(profile_id);
CREATE INDEX IF NOT EXISTS idx_link_clicks_date ON link_clicks(clicked_at);
CREATE INDEX IF NOT EXISTS idx_custom_themes_profile_id ON custom_themes(profile_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_themes_updated_at BEFORE UPDATE ON themes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_links_updated_at BEFORE UPDATE ON links
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_custom_themes_updated_at BEFORE UPDATE ON custom_themes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default themes
INSERT INTO themes (name, description, is_default, config) VALUES
('Classique', 'Thème simple et élégant avec fond blanc', true, '{
  "background": {
    "type": "solid",
    "color": "#ffffff"
  },
  "card": {
    "backgroundColor": "#f8fafc",
    "borderRadius": "12px",
    "border": "1px solid #e2e8f0",
    "shadow": "0 1px 3px rgba(0,0,0,0.1)"
  },
  "text": {
    "primary": "#1a202c",
    "secondary": "#4a5568",
    "accent": "#3182ce"
  },
  "button": {
    "backgroundColor": "#3182ce",
    "color": "#ffffff",
    "hoverBackgroundColor": "#2c5aa0"
  }
}'),
('Sombre', 'Thème sombre moderne', false, '{
  "background": {
    "type": "solid",
    "color": "#1a202c"
  },
  "card": {
    "backgroundColor": "#2d3748",
    "borderRadius": "12px",
    "border": "1px solid #4a5568",
    "shadow": "0 4px 6px rgba(0,0,0,0.3)"
  },
  "text": {
    "primary": "#f7fafc",
    "secondary": "#cbd5e0",
    "accent": "#63b3ed"
  },
  "button": {
    "backgroundColor": "#63b3ed",
    "color": "#1a202c",
    "hoverBackgroundColor": "#4299e1"
  }
}'),
('Gradient', 'Thème avec dégradé coloré', false, '{
  "background": {
    "type": "gradient",
    "gradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  },
  "card": {
    "backgroundColor": "rgba(255,255,255,0.95)",
    "borderRadius": "16px",
    "border": "none",
    "shadow": "0 8px 32px rgba(0,0,0,0.1)",
    "backdrop": "blur(10px)"
  },
  "text": {
    "primary": "#2d3748",
    "secondary": "#4a5568",
    "accent": "#667eea"
  },
  "button": {
    "backgroundColor": "#667eea",
    "color": "#ffffff",
    "hoverBackgroundColor": "#5a67d8"
  }
}'),
('Nature', 'Thème inspiré de la nature', false, '{
  "background": {
    "type": "gradient",
    "gradient": "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)"
  },
  "card": {
    "backgroundColor": "rgba(255,255,255,0.9)",
    "borderRadius": "20px",
    "border": "1px solid rgba(255,255,255,0.3)",
    "shadow": "0 8px 32px rgba(0,0,0,0.1)"
  },
  "text": {
    "primary": "#2d3748",
    "secondary": "#4a5568",
    "accent": "#38a169"
  },
  "button": {
    "backgroundColor": "#38a169",
    "color": "#ffffff",
    "hoverBackgroundColor": "#2f855a"
  }
}');

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE links ENABLE ROW LEVEL SECURITY;
ALTER TABLE link_clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_themes ENABLE ROW LEVEL SECURITY;

-- Create RLS policies

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Public profiles are viewable by username" ON profiles
  FOR SELECT USING (is_active = true);

-- Links policies
CREATE POLICY "Users can manage their own links" ON links
  FOR ALL USING (auth.uid() = profile_id);

CREATE POLICY "Active links are publicly viewable" ON links
  FOR SELECT USING (is_active = true);

-- Link clicks policies
CREATE POLICY "Users can view their own link clicks" ON link_clicks
  FOR SELECT USING (auth.uid() = profile_id);

CREATE POLICY "Anyone can insert link clicks" ON link_clicks
  FOR INSERT WITH CHECK (true);

-- Custom themes policies
CREATE POLICY "Users can manage their own custom themes" ON custom_themes
  FOR ALL USING (auth.uid() = profile_id);

-- Themes table is publicly readable (no RLS needed for default themes)
-- Users can read all themes but cannot modify them
GRANT SELECT ON themes TO anon, authenticated;

-- Create function to increment click count
CREATE OR REPLACE FUNCTION increment_link_clicks(link_uuid UUID)
RETURNS void AS $$
BEGIN
  UPDATE links 
  SET click_count = click_count + 1 
  WHERE id = link_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to get user stats
CREATE OR REPLACE FUNCTION get_user_stats(user_id UUID)
RETURNS TABLE(
  total_links INTEGER,
  active_links INTEGER,
  total_clicks INTEGER,
  clicks_today INTEGER,
  clicks_this_week INTEGER,
  clicks_this_month INTEGER
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    (SELECT COUNT(*)::INTEGER FROM links WHERE profile_id = user_id),
    (SELECT COUNT(*)::INTEGER FROM links WHERE profile_id = user_id AND is_active = true),
    (SELECT COALESCE(SUM(click_count), 0)::INTEGER FROM links WHERE profile_id = user_id),
    (SELECT COUNT(*)::INTEGER FROM link_clicks lc 
     JOIN links l ON lc.link_id = l.id 
     WHERE l.profile_id = user_id AND lc.clicked_at >= CURRENT_DATE),
    (SELECT COUNT(*)::INTEGER FROM link_clicks lc 
     JOIN links l ON lc.link_id = l.id 
     WHERE l.profile_id = user_id AND lc.clicked_at >= CURRENT_DATE - INTERVAL '7 days'),
    (SELECT COUNT(*)::INTEGER FROM link_clicks lc 
     JOIN links l ON lc.link_id = l.id 
     WHERE l.profile_id = user_id AND lc.clicked_at >= CURRENT_DATE - INTERVAL '30 days');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;