import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PageId, TEAM_INFO } from '../data/teamData';
import { FRAMER_EASE, Reveal, RevealGroup, RevealItem } from './Reveal';

interface ContactSectionProps {
  onNavigate: (pageId: PageId) => void;
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!TEAM_INFO.email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(TEAM_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="transition-colors duration-200">
      {/* 1. Page Header Banner */}
      <section className="border-b border-neutral-300 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-12 sm:pt-24 sm:pb-16">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: FRAMER_EASE }}
              className="text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-neutral-400 mb-4"
            >
              {TEAM_INFO.fullName} · Communication
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.92, delay: 0.1, ease: FRAMER_EASE }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white text-balance"
            >
              Contact Us
            </motion.h1>
          </div>
        </div>
      </section>

      {/* 2. Streamlined Contact & Socials Hub */}
      <section className="relative overflow-hidden border-b border-neutral-300 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#090909]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Intro Statement & Location */}
            <div className="lg:col-span-5 flex">
              <Reveal y={16} duration={0.94} className="w-full flex">
                <div className="relative w-full border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 sm:p-9 shadow-xs dark:shadow-none flex flex-col justify-between gap-8 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,0,0,0.05)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,255,255,0.08)_0%,transparent_55%)]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-neutral-950 dark:border-white"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="font-display text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-500">
                        Direct Channels
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 max-w-12 bg-neutral-300 dark:bg-neutral-800"
                      />
                    </div>
                    <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                      Reach out to {TEAM_INFO.fullName} in {TEAM_INFO.location} for
                      general team inquiries, FTC collaboration, or sponsorship
                      opportunities.
                    </p>
                  </div>

                  <div className="relative z-10 pt-6 border-t border-neutral-300 dark:border-neutral-800">
                    <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Location</span>
                    </div>
                    <p className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                      {TEAM_INFO.location}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Clean Interactive Email & Social Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <RevealGroup
                stagger={0.16}
                delayChildren={0.08}
                className="grid grid-cols-1 gap-5 h-full"
              >
                {/* Team Email Card */}
                <RevealItem y={16} duration={0.92} className="flex">
                  <div className="group relative w-full overflow-hidden border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 sm:p-9 shadow-xs dark:shadow-none hover:border-neutral-950 dark:hover:border-neutral-600 transition-colors duration-300 flex flex-col justify-between gap-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(0,0,0,0.055)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_100%_0%,rgba(255,255,255,0.09)_0%,transparent_55%)] opacity-75 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-neutral-950 dark:border-white"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-neutral-400">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Team Email</span>
                      </div>

                      {TEAM_INFO.email && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex h-8 items-center gap-1.5 px-3 border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-neutral-950 hover:text-neutral-950 dark:hover:border-white dark:hover:text-white transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="relative z-10">
                      {TEAM_INFO.email ? (
                        <a
                          href={`mailto:${TEAM_INFO.email}`}
                          className="group/link inline-flex items-center justify-between w-full gap-4 font-display text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white hover:opacity-85 transition-opacity break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
                        >
                          <span>{TEAM_INFO.email}</span>
                          <span className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-neutral-400 dark:border dark:border-neutral-700 shrink-0 group-hover/link:border-neutral-950 dark:group-hover/link:border-white group-hover/link:bg-neutral-950 group-hover/link:text-white dark:group-hover/link:bg-white dark:group-hover/link:text-neutral-950 transition-colors duration-300">
                            <ArrowUpRight
                              className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </a>
                      ) : (
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                          Team email address pending — will be added soon.
                        </p>
                      )}
                    </div>
                  </div>
                </RevealItem>

                {/* Instagram Card */}
                <RevealItem y={16} duration={0.92} className="flex">
                  {TEAM_INFO.instagramUrl ? (
                    <a
                      href={TEAM_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-full overflow-hidden border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 sm:p-9 shadow-xs dark:shadow-none hover:border-neutral-950 dark:hover:border-white transition-colors duration-300 flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_100%,rgba(0,0,0,0.06)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_100%_100%,rgba(255,255,255,0.10)_0%,transparent_55%)] opacity-75 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-neutral-950 dark:border-white"
                      />

                      <div className="relative z-10 flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-neutral-400">
                        <Instagram className="w-4 h-4" aria-hidden="true" />
                        <span>Instagram</span>
                      </div>

                      <div className="relative z-10 flex items-center justify-between gap-4">
                        <span className="font-display text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white">
                          {TEAM_INFO.instagramHandle || 'Follow @Fracture'}
                        </span>
                        <span className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-neutral-400 dark:border dark:border-neutral-700 shrink-0 group-hover:border-neutral-950 dark:group-hover:border-white group-hover:bg-neutral-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 transition-colors duration-300">
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </a>
                  ) : (
                    <div className="w-full border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 sm:p-9">
                      <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                        <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Instagram</span>
                      </div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        Instagram link pending — clickable profile link ready to connect.
                      </p>
                    </div>
                  )}
                </RevealItem>
              </RevealGroup>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inquiry Scope & Collaboration Details */}
      <section className="border-b border-neutral-300 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <RevealGroup
            stagger={0.16}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <RevealItem
              y={16}
              duration={0.92}
              className="border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#0c0c0c] p-7 sm:p-9"
            >
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-neutral-300 dark:border-neutral-800">
                <p className="font-display text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums">
                  01
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-neutral-300 dark:bg-neutral-800"
                />
              </div>
              <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white mb-3">
                General &amp; Team Inquiries
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-400">
                Questions about {TEAM_INFO.fullName}, regional Round Rock FIRST Tech
                Challenge scrimmages, technical outreach, or connecting with our team
                members.
              </p>
            </RevealItem>
            <RevealItem
              y={16}
              duration={0.92}
              className="border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#0c0c0c] p-7 sm:p-9"
            >
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-neutral-300 dark:border-neutral-800">
                <p className="font-display text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums">
                  02
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-neutral-300 dark:bg-neutral-800"
                />
              </div>
              <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white mb-3">
                Sponsorship &amp; Mentorship
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                Space reserved for community sponsors, engineering mentors, and local
                Round Rock organizations interested in supporting our build season and
                competition travel.
              </p>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* 4. Return Navigation Bar */}
      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <Reveal y={16} duration={0.92}>
            <div className="relative border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-50/80 dark:bg-[#0c0c0c] p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-neutral-950 dark:border-white"
              />
              <div>
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5">
                  Explore More
                </p>
                <p className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                  Return to {TEAM_INFO.fullName} Overview
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="inline-flex h-11 items-center gap-2.5 px-6 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <span>Home</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex h-11 items-center gap-2 px-5 border-[1.5px] border-neutral-400 dark:border dark:border-neutral-700 bg-white dark:bg-transparent text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:border-neutral-950 dark:hover:border-white transition-colors cursor-pointer"
                >
                  <span>About Us</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
