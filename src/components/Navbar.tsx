import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate, isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFD5C2] dark:border-[#2D3731] bg-[#FAF6EE]/95 dark:bg-[#111513]/95 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4] whitespace-nowrap shrink-0 transition-colors"
        >
          Jess Family Restaurant
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#153D30] dark:text-[#DFB45E] font-semibold'
                    : 'text-[#52574F] dark:text-[#B8B3A5] hover:text-[#153D30] dark:hover:text-[#F4EFE4]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#A97722] dark:bg-[#DFB45E] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Dark/Light Mode Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex items-center justify-center gap-2 h-10 px-3.5 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-[#1E211E] dark:text-[#F4EFE4] hover:border-[#153D30] dark:hover:border-[#DFB45E] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-[#DFB45E]" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#153D30]" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-[#1E211E] dark:text-[#F4EFE4] cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DFD5C2] dark:border-[#2D3731] bg-[#FAF6EE] dark:bg-[#111513] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center h-11 px-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#153D30] text-[#FAF6EE] dark:bg-[#1E5442] dark:text-[#F4EFE4]'
                      : 'text-[#1E211E] dark:text-[#F4EFE4] hover:bg-[#F2EBDD] dark:hover:bg-[#191F1B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
