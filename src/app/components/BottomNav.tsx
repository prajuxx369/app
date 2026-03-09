'use client'

import Link from 'next/link'
import { Home, Search, ShoppingBag, Heart, User, Compass, ConciergeBell } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    { name: 'Shop', path: '/handbags', icon: <ShoppingBag className="w-6 h-6" /> },
    { name: 'Discover', path: '/', icon: <Compass className="w-6 h-6" /> },
    { name: 'Services', path: '/services', icon: <ConciergeBell className="w-6 h-6" /> },
    { name: 'Wishlist', path: '/wishlist', icon: <Heart className="w-6 h-6" /> },
    { name: 'Profile', path: '/profile', icon: <User className="w-6 h-6" /> },
  ]

  // Some pages (like splash or checkout) might not show the bottom nav
  if (pathname === '/splash' || pathname?.includes('/checkout')) {
    return null
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 flex justify-around items-center px-4 py-3 pb-safe">
      {navItems.map((item) => {
        const isActive = pathname === item.path || (item.path !== '/' && pathname?.startsWith(item.path))

        return (
          <Link
            key={item.name}
            href={item.path}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-primary' : 'text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}
