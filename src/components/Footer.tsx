import { ArrowUpRight, Instagram, Mail } from 'lucide-react';
import { NAV_ITEMS, PageId, TEAM_INFO } from '../data/teamData';
import { FractureLogo } from './FractureLogo';
import { Reveal } from './Reveal';

interface FooterProps {
  onNavigate: (pageId: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-neutral-300 dark:border-neutral-800 bg-white dark:bg-[#080808] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <Reveal y={12} duration={0.85}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-neutral-300 dark:border-neutral-800">
            {/* Team Identity */}
            <div className="md:col-span-5 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-4">
                <FractureLogo size="sm" />
                <span className="font-display text-lg font-bold tracking-wide text-neutral-950 dark:text-white">
                  {TEAM_INFO.fullName}
                </span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {TEAM_INFO.organization}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-1">
                {TEAM_INFO.location}
              </p>
            </div>

            {/* Page Navigation Mirror */}
            <div className="md:col-span-3">
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-3">
                Pages
              </p>
              <ul className="space-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                      }}
                      className="text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social Placeholders */}
            <div className="md:col-span-4 space-y-4">
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Contact &amp; Social
              </p>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <Mail
                    className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0"
                    aria-hidden="true"
                  />
                  {TEAM_INFO.email ? (
                    <a
                      href={`mailto:${TEAM_INFO.email}`}
                      className="text-neutral-950 dark:text-white hover:underline"
                    >
                      {TEAM_INFO.email}
                    </a>
                  ) : (
                    <span className="text-neutral-400 dark:text-neutral-500">
                      Email: Pending
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <Instagram
                    className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0"
                    aria-hidden="true"
                  />
                  {TEAM_INFO.instagramUrl ? (
                    <a
                      href={TEAM_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-950 dark:text-white hover:underline"
                    >
                      <span>{TEAM_INFO.instagramHandle || 'Instagram'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-neutral-400 dark:text-neutral-500">
                      Instagram: Link pending
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-500">
            <p>
              © {new Date().getFullYear()} {TEAM_INFO.fullName}. All rights reserved.
            </p>
            <p>{TEAM_INFO.location}</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
