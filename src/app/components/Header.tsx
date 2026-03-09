'use client'

import Link from 'next/link'
import { Search, ShoppingBag, Menu, Heart, User } from 'lucide-react'

interface HeaderProps {
  title?: string
  showSearch?: boolean
  showMenu?: boolean
  showBag?: boolean
  showWishlist?: boolean
  showMyLV?: boolean
  transparent?: boolean
  backButton?: boolean
}

export default function Header({
  title = "LOUIS VUITTON",
  showSearch = true,
  showMenu = true,
  showBag = true,
  showWishlist = false,
  showMyLV = false,
  transparent = false,
  backButton = false
}: HeaderProps) {
  return (
    <header className={`sticky top-0 z-50 transition-colors ${transparent ? 'bg-transparent' : 'bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800'}`}>
      <div className="flex items-center justify-between px-4 py-4 md:px-6">

        {/* Left Actions */}
        <div className="flex items-center gap-4 flex-1">
          {backButton ? (
            <Link href="/" className="flex size-10 items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
          ) : showMenu ? (
            <button className="flex items-center gap-2 hover:opacity-70 transition-opacity">
              <Menu className="w-6 h-6" />
              <span className="text-xs uppercase tracking-widest font-medium hidden md:block">Menu</span>
            </button>
          ) : null}

          {showSearch && !backButton && (
            <button className="flex items-center gap-2 hover:opacity-70 transition-opacity">
              <Search className="w-6 h-6" />
              <span className="text-xs uppercase tracking-widest font-medium hidden md:block">Search</span>
            </button>
          )}
        </div>

        {/* Center Title */}
        <div className="flex-1 flex justify-center">
          {title === "LOUIS VUITTON" ? (
             <Link href="/">
               <h1 className={`font-serif text-xl md:text-3xl tracking-[0.2em] font-bold uppercase text-center ${transparent ? 'text-white' : ''}`}>
                 {title}
               </h1>
             </Link>
          ) : (
            <h1 className="text-sm md:text-lg font-bold tracking-[0.2em] uppercase text-center whitespace-nowrap px-4">
               {title}
            </h1>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center justify-end gap-4 md:gap-6 flex-1">
          {showWishlist && (
            <Link href="/wishlist" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
              <span className="text-xs uppercase tracking-widest font-medium hidden md:block">Wishlist</span>
              <Heart className="w-6 h-6" />
            </Link>
          )}
          {showMyLV && (
            <Link href="/profile" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
              <span className="text-xs uppercase tracking-widest font-medium hidden md:block">My LV</span>
              <User className="w-6 h-6" />
            </Link>
          )}
          {showBag && (
            <Link href="/cart" className="relative hover:opacity-70 transition-opacity flex items-center justify-center size-10">
              <ShoppingBag className="w-6 h-6" />
              {/* Optional badge */}
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
