import { useEffect, useState } from 'react';
import {
  DEFAULT_CLOSING_NOTICE,
  DEFAULT_OWNER_PROFILE,
  INITIAL_MENU_ITEMS,
} from './data/restaurantConfig';
import type { ClosingNotice, OwnerProfile, PageId, SiteContentState } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OwnerEditorDrawer } from './components/OwnerEditorDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { GalleryOwnerPage } from './pages/GalleryOwnerPage';
import { AboutReviewsPage } from './pages/AboutReviewsPage';
import { ContactLocationPage } from './pages/ContactLocationPage';

const THEME_STORAGE_KEY = 'jess-theme';
const CONTENT_STORAGE_KEY = 'jess-site-content';

const VALID_PAGES: PageId[] = ['home', 'menu', 'gallery', 'about', 'contact'];

const PAGE_TITLES: Record<PageId, string> = {
  home: 'JESS FAMILY RESTAURANT – Verna, Cortalim, Goa',
  menu: 'Menu – JESS FAMILY RESTAURANT, Verna Goa',
  gallery: 'Gallery & Owner – JESS FAMILY RESTAURANT, Verna Goa',
  about: 'About & Reviews – JESS FAMILY RESTAURANT, Verna Goa',
  contact: 'Contact & Location – JESS FAMILY RESTAURANT, Verna Goa',
};

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getDefaultMenuPrices(): Record<string, number> {
  const prices: Record<string, number> = {};
  for (const item of INITIAL_MENU_ITEMS) {
    prices[item.id] = item.price;
  }
  return prices;
}

function loadSavedContent(): SiteContentState {
  const fallback: SiteContentState = {
    owner: DEFAULT_OWNER_PROFILE,
    closingNotice: DEFAULT_CLOSING_NOTICE,
    menuPrices: getDefaultMenuPrices(),
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SiteContentState>;
    return {
      owner: parsed.owner ? { ...DEFAULT_OWNER_PROFILE, ...parsed.owner } : DEFAULT_OWNER_PROFILE,
      closingNotice: parsed.closingNotice
        ? { ...DEFAULT_CLOSING_NOTICE, ...parsed.closingNotice }
        : DEFAULT_CLOSING_NOTICE,
      menuPrices: {
        ...getDefaultMenuPrices(),
        ...(parsed.menuPrices ?? {}),
      },
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [siteContent, setSiteContent] = useState<SiteContentState>(loadSavedContent);
  const [editorOpen, setEditorOpen] = useState(false);

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark]);

  // Persist editable placeholders (owner details, closing notice, menu prices)
  useEffect(() => {
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(siteContent));
    } catch {
      // Ignore storage errors (e.g., quota exceeded on huge uploaded photo)
    }
  }, [siteContent]);

  // Sync hash routing on browser back/forward
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title per page
  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveOwner = (owner: OwnerProfile) => {
    setSiteContent((prev) => ({ ...prev, owner }));
  };

  const handleSaveClosingNotice = (closingNotice: ClosingNotice) => {
    setSiteContent((prev) => ({ ...prev, closingNotice }));
  };

  const handleSaveMenuPrices = (menuPrices: Record<string, number>) => {
    setSiteContent((prev) => ({ ...prev, menuPrices }));
  };

  const handleResetAll = () => {
    setSiteContent({
      owner: DEFAULT_OWNER_PROFILE,
      closingNotice: DEFAULT_CLOSING_NOTICE,
      menuPrices: getDefaultMenuPrices(),
    });
    try {
      localStorage.removeItem(CONTENT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E211E] dark:bg-[#111513] dark:text-[#F4EFE4] transition-colors duration-200">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            owner={siteContent.owner}
            closingNotice={siteContent.closingNotice}
            menuPrices={siteContent.menuPrices}
            onOpenEditor={() => setEditorOpen(true)}
          />
        )}

        {activePage === 'menu' && (
          <MenuPage
            menuPrices={siteContent.menuPrices}
            onOpenEditor={() => setEditorOpen(true)}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryOwnerPage
            owner={siteContent.owner}
            onOpenEditor={() => setEditorOpen(true)}
          />
        )}

        {activePage === 'about' && <AboutReviewsPage onNavigate={handleNavigate} />}

        {activePage === 'contact' && (
          <ContactLocationPage closingNotice={siteContent.closingNotice} />
        )}
      </main>

      <Footer
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenEditor={() => setEditorOpen(true)}
        closingNotice={siteContent.closingNotice}
      />

      <OwnerEditorDrawer
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        owner={siteContent.owner}
        closingNotice={siteContent.closingNotice}
        menuPrices={siteContent.menuPrices}
        onSaveOwner={handleSaveOwner}
        onSaveClosingNotice={handleSaveClosingNotice}
        onSaveMenuPrices={handleSaveMenuPrices}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
