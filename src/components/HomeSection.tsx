import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PageId, TEAM_INFO, TEAM_ROSTER } from '../data/teamData';
import { FractureLogo } from './FractureLogo';
import { FRAMER_EASE, Reveal, RevealGroup, RevealItem } from './Reveal';

interface HomeSectionProps {
  onNavigate: (pageId: PageId) => void;
}

export function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <div className="transition-colors duration-200">
      {/* 1. Minimalist Centerpiece Hero */}
      <section className="relative overflow-hidden border-b border-neutral-300 dark:border-neutral-900 bg-white dark:bg-[#050505]">
        {/* Subtle Holographic Team Number Background Detail */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span className="font-display text-[26vw] sm:text-[23vw] lg:text-[21vw] font-normal tracking-[0.08em] leading-none whitespace-nowrap bg-gradient-to-b from-neutral-950/[0.065] via-neutral-950/[0.035] to-neutral-950/[0.01] dark:from-white/[0.065] dark:via-white/[0.03] dark:to-white/[0.008] bg-clip-text text-transparent">
            37687
          </span>
        </div>

        {/* Subtle Ambient Depth Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_25%,rgba(255,255,255,0.65)_100%)] dark:bg-[radial-gradient(circle_at_50%_46%,transparent_25%,rgba(5,5,5,0.75)_100%)]"
        />

        {/* Hero Focal Composition */}
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-16 sm:py-20 text-center">
          <div className="flex flex-col items-center max-w-3xl">
            {/* Central Fracture Logo */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.975 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: FRAMER_EASE }}
              className="w-40 h-40 sm:w-48 sm:h-48 lg:w-52 lg:h-52 mb-9 sm:mb-10 bg-[#0a0a0a] border-2 border-neutral-900 dark:border dark:border-neutral-800/80"
            >
              <FractureLogo size="hero" className="border-0" />
            </motion.div>

            {/* Wordmark */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.14, ease: FRAMER_EASE }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-[0.28em] sm:tracking-[0.34em] uppercase text-neutral-950 dark:text-white leading-none pl-[0.28em] sm:pl-[0.34em] mb-4"
            >
              {TEAM_INFO.name}
            </motion.h1>

            {/* Subtitle Datum */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.24, ease: FRAMER_EASE }}
              className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-neutral-500 dark:text-neutral-400 mb-10"
            >
              Robotics · FTC Team {TEAM_INFO.teamNumber} · {TEAM_INFO.location}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: FRAMER_EASE }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex h-11 items-center justify-center px-7 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium tracking-[0.14em] uppercase hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
              >
                About Us
              </button>

              <button
                type="button"
                onClick={() => onNavigate('roster')}
                className="inline-flex h-11 items-center justify-center gap-2 px-7 border-[1.5px] border-neutral-500 dark:border dark:border-neutral-700 bg-white dark:bg-transparent text-xs font-medium tracking-[0.14em] uppercase text-neutral-900 dark:text-neutral-100 hover:border-neutral-950 dark:hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
              >
                <span>Team Roster</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Overview & Page Directory */}
      <section className="bg-neutral-50/70 dark:bg-[#080808]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <Reveal y={16} duration={0.92}>
            <div className="relative border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0c0c0c]">
              {/* Subtle geometric corner ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-neutral-950 dark:border-white"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-neutral-950 dark:border-white"
              />

              <RevealGroup
                stagger={0.12}
                delayChildren={0.1}
                className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-300 dark:divide-neutral-800"
              >
                <RevealItem y={12} duration={0.82} className="p-6 sm:p-7">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-neutral-400 mb-2">
                    Team
                  </p>
                  <p className="font-display text-sm sm:text-base text-neutral-950 dark:text-white">
                    {TEAM_INFO.fullName}
                  </p>
                </RevealItem>
                <RevealItem y={12} duration={0.82} className="p-6 sm:p-7">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-neutral-400 mb-2">
                    Program
                  </p>
                  <p className="font-display text-sm sm:text-base text-neutral-950 dark:text-white">
                    FTC Robotics
                  </p>
                </RevealItem>
                <RevealItem y={12} duration={0.82} className="p-6 sm:p-7">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-neutral-400 mb-2">
                    Location
                  </p>
                  <p className="font-display text-sm sm:text-base text-neutral-950 dark:text-white">
                    {TEAM_INFO.location}
                  </p>
                </RevealItem>
                <RevealItem y={12} duration={0.82} className="p-6 sm:p-7">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-neutral-400 mb-2">
                    Members
                  </p>
                  <p className="font-display text-sm sm:text-base text-neutral-950 dark:text-white tabular-nums">
                    {TEAM_ROSTER.length} Active
                  </p>
                </RevealItem>
              </RevealGroup>
            </div>
          </Reveal>

          <RevealGroup
            stagger={0.15}
            delayChildren={0.1}
            className="pt-12 sm:pt-14 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <RevealItem y={16} duration={0.9} className="flex">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="w-full group text-left border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 shadow-xs dark:shadow-none hover:border-neutral-950 dark:hover:border-white hover:bg-neutral-50/70 dark:hover:bg-[#111111] transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-neutral-300 dark:border-neutral-800">
                  <span className="font-display text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    01
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 dark:group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base text-neutral-950 dark:text-white mb-2">
                    About Us
                  </h2>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    Mission, background, and team identity.
                  </p>
                </div>
              </button>
            </RevealItem>

            <RevealItem y={16} duration={0.9} className="flex">
              <button
                type="button"
                onClick={() => onNavigate('roster')}
                className="w-full group text-left border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 shadow-xs dark:shadow-none hover:border-neutral-950 dark:hover:border-white hover:bg-neutral-50/70 dark:hover:bg-[#111111] transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-neutral-300 dark:border-neutral-800">
                  <span className="font-display text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    02
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 dark:group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base text-neutral-950 dark:text-white mb-2">
                    Team Roster
                  </h2>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    Individual profiles for all five members.
                  </p>
                </div>
              </button>
            </RevealItem>

            <RevealItem y={16} duration={0.9} className="flex">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full group text-left border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 shadow-xs dark:shadow-none hover:border-neutral-950 dark:hover:border-white hover:bg-neutral-50/70 dark:hover:bg-[#111111] transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-neutral-300 dark:border-neutral-800">
                  <span className="font-display text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    03
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 dark:group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base text-neutral-950 dark:text-white mb-2">
                    Contact Us
                  </h2>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    Inquiries, sponsorship, and social links.
                  </p>
                </div>
              </button>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* 3. Support & Donation Section */}
      {TEAM_INFO.donationUrl && (
        <section
          aria-labelledby="donate-heading"
          className="border-t border-neutral-300 dark:border-neutral-900 bg-white dark:bg-[#050505]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className="mx-auto max-w-4xl">
              {/* Primary Prominent Donation Panel */}
              <Reveal y={18} scale={0.985} duration={1.0}>
                <div className="group relative overflow-hidden border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-50 dark:bg-[#080808] px-6 py-16 sm:px-12 sm:py-24 text-center shadow-xs dark:shadow-none transition-colors duration-500 hover:border-neutral-950 dark:hover:border-neutral-600">
                  {/* Subtle diagonal monochrome corner lighting */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,0,0,0.07)_0%,transparent_54%),radial-gradient(ellipse_at_100%_100%,rgba(0,0,0,0.07)_0%,transparent_54%)] dark:bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,255,255,0.12)_0%,transparent_54%),radial-gradient(ellipse_at_100%_100%,rgba(255,255,255,0.10)_0%,transparent_54%)] opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                  />

                  {/* Subtle architectural grid overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.045]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                      backgroundSize: '56px 56px',
                    }}
                  />

                  {/* Precision drafting corner ticks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-neutral-500/70 dark:border-neutral-600"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-neutral-500/70 dark:border-neutral-600"
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <h2
                      id="donate-heading"
                      className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white mb-7 text-balance"
                    >
                      Donate
                    </h2>

                    <a
                      href={TEAM_INFO.donationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Donate to ${TEAM_INFO.fullName} (opens in new tab)`}
                      className="group/btn inline-flex h-12 items-center justify-center gap-2.5 px-8 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium tracking-[0.14em] uppercase hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
                    >
                      <span>Donate</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </Reveal>

              {/* Separate Fiscal Sponsorship Disclaimer Panel */}
              {TEAM_INFO.fiscalSponsorshipDescription && (
                <Reveal y={14} delay={0.18} duration={0.95}>
                  <div className="relative mt-5 overflow-hidden border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-50/80 dark:bg-[#090909] px-6 py-5 sm:px-8 sm:py-6 shadow-xs dark:shadow-none">
                    {/* Subtle bottom-right monochrome light accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_100%,rgba(0,0,0,0.055)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_100%_100%,rgba(255,255,255,0.085)_0%,transparent_55%)]"
                    />
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
                      <p className="text-sm sm:text-[0.9375rem] leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {TEAM_INFO.fiscalSponsorshipDescription}
                      </p>
                      <a
                        href={TEAM_INFO.donationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Donate to ${TEAM_INFO.fullName} (opens in new tab)`}
                        className="group/small-btn inline-flex h-10 items-center justify-center gap-2 px-5 border-[1.5px] border-neutral-500 dark:border dark:border-neutral-700 bg-white dark:bg-[#0d0d0d] text-xs font-medium tracking-[0.14em] uppercase text-neutral-950 dark:text-white hover:border-neutral-950 dark:hover:border-white hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors duration-300 whitespace-nowrap shrink-0 self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
                      >
                        <span>Donate</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-300 group-hover/small-btn:translate-x-0.5 group-hover/small-btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
