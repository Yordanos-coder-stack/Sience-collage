"use client";
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, GraduationCap, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = {
    about: [
      { name: 'History', href: '/about/history' },
      { name: 'Mission & Vision', href: '/about/mission-vision' },
      { name: 'Leadership', href: '/about/leadership' },
      { name: 'Accreditation', href: '/about/accreditation' },
    ],
    departments: [
      { name: 'Mathematics', href: '/departments/mathematics' },
      { name: 'Physics', href: '/departments/physics' },
      { name: 'Chemistry', href: '/departments/chemistry' },
      { name: 'Biology', href: '/departments/biology' },
      { name: 'Computer Science', href: '/departments/computer-science' },
      { name: 'Statistics', href: '/departments/statistics' },
    ],
    research: [
      { name: 'Research Areas', href: '/research/research-areas' },
      { name: 'Publications', href: '/research/publications' },
      { name: 'Projects', href: '/research/projects' },
      { name: 'Collaborations', href: '/research/collaborations' },
    ],
    news: [
      { name: 'Latest News', href: '/news/latest-news' },
      { name: 'Events', href: '/news/events' },
      { name: 'Announcements', href: '/news/announcements' },
      { name: 'Newsletter', href: '/news/newsletter' },
    ],
    contact: [
      { name: 'Contact Information', href: '/contact/contact-information' },
      { name: 'Location', href: '/contact/location' },
      { name: 'Staff Directory', href: '/contact/staff-directory' },
      { name: 'Feedback', href: '/#contact' },
    ],
  };


  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo and Title */}
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-10 h-10 text-blue-600" />
              <div>
                <h1 className="text-blue-900">College of Science</h1>
                <p className="text-sm text-gray-600">Bahir Dar University</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex items-center space-x-8">
                <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Home
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors">
                    About <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                    {navItems.about.map((item) => (
                      <DropdownMenuItem key={item.name} asChild>
                        <Link href={item.href} className="w-full cursor-pointer">{item.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors">
                    Departments <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                    {navItems.departments.map((item) => (
                      <DropdownMenuItem key={item.name} asChild>
                        <Link href={item.href} className="w-full cursor-pointer">{item.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors">
                    Research <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                    {navItems.research.map((item) => (
                      <DropdownMenuItem key={item.name} asChild>
                        <Link href={item.href} className="w-full cursor-pointer">{item.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors">
                    News <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                    {navItems.news.map((item) => (
                      <DropdownMenuItem key={item.name} asChild>
                        <Link href={item.href} className="w-full cursor-pointer">{item.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors">
                    Contact <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                    {navItems.contact.map((item) => (
                      <DropdownMenuItem key={item.name} asChild>
                        <Link href={item.href} className="w-full cursor-pointer">{item.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </nav>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              <Link 
                href="/" 
                className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 py-2 text-gray-700 hover:text-blue-600 transition-colors">
                  About <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                  {navItems.about.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="w-full cursor-pointer" onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 py-2 text-gray-700 hover:text-blue-600 transition-colors">
                  Departments <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                  {navItems.departments.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="w-full cursor-pointer" onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 py-2 text-gray-700 hover:text-blue-600 transition-colors">
                  Research <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                  {navItems.research.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="w-full cursor-pointer" onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 py-2 text-gray-700 hover:text-blue-600 transition-colors">
                  News <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                  {navItems.news.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="w-full cursor-pointer" onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 py-2 text-gray-700 hover:text-blue-600 transition-colors">
                  Contact <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" onCloseAutoFocus={(e) => e.preventDefault()}>
                  {navItems.contact.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="w-full cursor-pointer" onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}