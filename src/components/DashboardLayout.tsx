'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  return (
    <div>
      <nav>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/links">Links</Link>
        <Link href="/dashboard/profile">Profile</Link>
        <Link href="/dashboard/analytics">Analytics</Link>
        <Link href="/dashboard/settings">Settings</Link>
        <button onClick={handleLogout}>Logout</button>
      </nav>
      <main>{children}</main>
    </div>
  )
}
