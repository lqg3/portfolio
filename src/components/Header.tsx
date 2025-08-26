'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }
  return (
    <header className="absolute z-500 backdrop-blur-md w-full py-4 px-8 flex items-center justify-between">
      <div className="flex">
        <img
          src="/logotext.svg"
          className="h-8 w-auto md:h-10"
          alt="SMCS Logo"
        />
      </div>
      <nav className="">
        <div id="large-screen-nav" className="gap-6 md:flex hidden">
            <Link href="/" aria-current={isActive('/') ? 'page' : undefined} className={`cursor-pointer ${isActive('/') ? 'text-white' : 'text-white/50'} hover:text-white/80 text-button`}>Home</Link>
            <Link href="/qualifications" aria-current={isActive('/qualifications') ? 'page' : undefined} className={`cursor-pointer ${isActive('/qualifications') ? 'text-white' : 'text-white/50'} hover:text-white/80 text-button`}>Qualifications</Link>
            <Link href="/projects" aria-current={isActive('/projects') ? 'page' : undefined} className={`cursor-pointer ${isActive('/projects') ? 'text-white' : 'text-white/50'} hover:text-white/80 text-button`}>Projects</Link>
            <Link href="/other" aria-current={isActive('/other') ? 'page' : undefined} className={`cursor-pointer ${isActive('/other') ? 'text-white' : 'text-white/50'} hover:text-white/80 text-button`}>Other</Link>
        </div>
      </nav>
    </header>
  );
}