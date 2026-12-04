import React, { useState } from 'react';
import { LogOut, Menu, Shield, UserCheck, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHeritageData } from '../context/HeritageDataContext';
import { DIRECTORY_CHAPTERS } from '../data/ogumeData';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  transparentOverHero?: boolean;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  currentPath,
  onNavigate,
  transparentOverHero = false,
}) => {
  const { user, role, isEditorialStaff, signInWithGoogle, signOut } = useAuth();
  const { siteConfig } = useHeritageData();
  const [drawerOpen, setDrawerOpen] = useState(false);

  let navItems: { label: string; path: string }[] = [
    { label: 'History', path: '/history' },
    { label: 'Villages', path: '/villages' },
    { label: 'Culture', path: '/culture' },
    { label: 'Museum', path: '/archives' },
    { label: 'Memory Project', path: '/memory-project' },
  ];
  try {
    const parsed = JSON.parse(siteConfig.navOrder);
    if (Array.isArray(parsed) && parsed.length > 0) {
      navItems = parsed.slice(0, 5);
    }
  } catch {
    // Use default nav items
  }

  const handleLink = (path: string) => {
    setDrawerOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`w-full z-40 transition-colors ${
          transparentOverHero
            ? 'absolute top-0 left-0 right-0 bg-gradient-to-b from-[#121210]/75 to-transparent text-[#FBF9F5] border-b border-white/10'
            : 'sticky top-0 bg-[#121210]/72 backdrop-blur-md text-[#FBF9F5] border-b border-white/12'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLink('/')}
            className="font-serif text-2xl md:text-[30px] font-medium tracking-[0.18em] whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            OGUME
          </button>

          {/* Zone 2: 5 Concise Single-Line Text Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-[0.04em]"
          >
            {navItems.map((item) => {
              const active =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(item.path));
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLink(item.path)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                    active
                      ? 'border-[#C59B4F] text-[#C59B4F]'
                      : 'border-transparent text-[#FBF9F5]/85 hover:text-[#FBF9F5] hover:border-white/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Heritage Directory and Account Menu"
              className="px-4 py-2 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-2 transition-colors cursor-pointer bg-[#C59B4F] text-[#121210] hover:bg-[#d8af63]"
            >
              <Menu className="w-4 h-4" />
              <span>Directory</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full Institutional Index & Account Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#121210]/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Ogume Institutional Directory"
        >
          <div className="w-full max-w-2xl bg-[#121210] text-[#FBF9F5] h-full overflow-y-auto border-l border-white/15 flex flex-col">
            <div className="px-6 md:px-10 py-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <p className="font-serif text-2xl font-medium tracking-[0.18em] text-[#C59B4F]">OGUME</p>
                <p className="text-xs text-[#FBF9F5]/65 tracking-wide mt-0.5">
                  Ndokwa West LGA · Delta State, Nigeria
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close Directory"
                className="p-2.5 rounded-lg border border-white/15 text-[#FBF9F5]/80 hover:text-white hover:border-[#C59B4F] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Account & Curatorial Access Strip */}
            <div className="px-6 md:px-10 py-5 bg-[#1C1B18] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              {user ? (
                <div className="flex items-center gap-3 min-w-0">
                  <UserCheck className="w-4 h-4 text-[#C59B4F] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#FBF9F5] truncate">
                      {user.displayName || user.email}
                    </p>
                    <p className="text-xs text-[#FBF9F5]/60">
                      Role: {role.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-medium text-[#FBF9F5]">
                    Contributor & Curator Portal
                  </p>
                  <p className="text-xs text-[#FBF9F5]/60">
                    Sign in to submit family memories or access the Admin CMS.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-3">
                {isEditorialStaff && (
                  <button
                    type="button"
                    onClick={() => handleLink('/admin')}
                    className="px-4 py-2 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#d8af63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin CMS</span>
                  </button>
                )}
                {user ? (
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="px-4 py-2 rounded-lg border border-white/20 text-xs text-[#FBF9F5] inline-flex items-center gap-1.5 hover:border-[#C59B4F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="px-4 py-2 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold hover:bg-[#d8af63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sign In with Google
                  </button>
                )}
              </div>
            </div>

            {/* Complete 20-Page Index */}
            <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
              {DIRECTORY_CHAPTERS.map((group) => (
                <div key={group.chapter}>
                  <p className="museum-kicker text-[#C59B4F] mb-3 pb-2 border-b border-white/10">
                    {group.chapter}
                  </p>
                  <ul className="space-y-2">
                    {group.links.map((link) => {
                      const active = currentPath === link.path;
                      return (
                        <li key={link.path}>
                          <button
                            type="button"
                            onClick={() => handleLink(link.path)}
                            className={`text-left text-sm py-1 transition-colors cursor-pointer ${
                              active
                                ? 'text-[#C59B4F] font-semibold'
                                : 'text-[#FBF9F5]/80 hover:text-white'
                            }`}
                          >
                            {link.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="px-6 md:px-10 py-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FBF9F5]/55">
              <span>Ogume — A Heritage. A People. An Eternal Story.</span>
              <button
                type="button"
                onClick={() => handleLink('/admin')}
                className="text-[#C59B4F] hover:underline cursor-pointer"
              >
                Editorial & Administrator Console
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
