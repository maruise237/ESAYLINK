'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function ProfilePage() {
  const { username } = useParams()
  const [profile, setProfile] = useState<any>(null)
  const [links, setLinks] = useState<any[]>([])

  useEffect(() => {
    if (username) {
      getProfile()
    }
  }, [username])

  const getProfile = async () => {
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .single()

    if (profile) {
      setProfile(profile)
      getLinks(profile.id)
    }
  }

  const getLinks = async (userId: string) => {
    const { data: links } = await supabase
      .from('links')
      .select('*')
      .eq('user_id', userId)
    
    if (links) {
      setLinks(links)
    }
  }

  if (!profile) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h1>{profile.username}</h1>
      <ul>
        {links.map((link) => (
          <li key={link.id}>
            <a href={link.url} target="_blank" rel="noreferrer">
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
