import React from 'react';
import { DIRECTORY_CHAPTERS, INITIAL_VILLAGES } from '../data/ogumeData';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-20 bg-[#121210] text-[#FBF9F5] border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-serif text-3xl font-medium tracking-[0.18em] text-[#C59B4F]">OGUME</p>
            <p className="font-serif italic text-sm tracking-[0.08em] text-[#FBF9F5]/80">
              A Heritage. A People. An Eternal Story.
            </p>
            <p className="text-sm text-[#FBF9F5]/70 leading-relaxed max-w-sm">
              Discover Our Roots. Preserve Our Heritage. Inspire Our Future. Dedicated to the living
              memory of Ogume, Ndokwa West Local Government Area, Delta State, Nigeria.
            </p>
            <div className="pt-2 text-xs text-[#FBF9F5]/55 space-y-1">
              <p>Editorial Policy: Documented history and oral traditions are clearly distinguished.</p>
              <p>Sacred Knowledge Charter: Restricted customs are respected and never published without elder consent.</p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {DIRECTORY_CHAPTERS.map((group) => (
              <div key={group.chapter}>
                <p className="museum-kicker text-[#C59B4F] mb-3">
                  {group.chapter}
                </p>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <button
                        type="button"
                        onClick={() => onNavigate(link.path)}
                        className="text-left text-xs text-[#FBF9F5]/75 hover:text-[#C59B4F] transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="py-6 border-b border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FBF9F5]/65">
          <span className="museum-kicker text-[#C59B4F]">
            The Seven Villages:
          </span>
          {INITIAL_VILLAGES.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => onNavigate(`/villages/${v.slug}`)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {v.name}
            </button>
          ))}
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FBF9F5]/55">
          <p>© {new Date().getFullYear()} Ogume Digital Heritage Institution · Ndokwa West, Delta State, Nigeria</p>
          <div className="flex items-center gap-6">
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              XML Sitemap
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/memory-project')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Digital Memory Project
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="text-[#C59B4F] hover:underline cursor-pointer"
            >
              Curator & Admin CMS
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
