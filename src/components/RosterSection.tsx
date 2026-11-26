import { ArrowRight, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PageId, TEAM_INFO, TEAM_ROSTER } from '../data/teamData';
import { FRAMER_EASE, Reveal, RevealGroup, RevealItem } from './Reveal';

interface RosterSectionProps {
  onNavigate: (pageId: PageId) => void;
}

export function RosterSection({ onNavigate }: RosterSectionProps) {
  const scrollToMember = (id: string) => {
    const el = document.getElementById(`member-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="transition-colors duration-200">
      {/* 1. Page Header Banner */}
      <section className="border-b border-neutral-300 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: FRAMER_EASE }}
          >
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-neutral-400 mb-4">
              {TEAM_INFO.fullName} · {TEAM_ROSTER.length} Active Members
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white mb-5 text-balance">
                  Team Roster
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                  Meet the individual engineers, builders, and programmers driving{' '}
                  {TEAM_INFO.fullName} in {TEAM_INFO.location}. Scroll down to view each
                  team member&apos;s dedicated profile.
                </p>
              </div>

              {/* Quick on-page index */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t lg:border-t-0 pt-4 lg:pt-0 border-neutral-300 dark:border-neutral-800">
                {TEAM_ROSTER.map((member, idx) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => scrollToMember(member.id)}
                    className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer tabular-nums"
                  >
                    {String(idx + 1).padStart(2, '0')}. {member.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Vertical Stacked Two-Column Member Sections */}
      <div>
        {TEAM_ROSTER.map((member, index) => {
          const formattedIndex = String(index + 1).padStart(2, '0');
          const isAlternating = index % 2 === 1;

          return (
            <section
              key={member.id}
              id={`member-${member.id}`}
              className={`scroll-mt-20 border-b border-neutral-300 dark:border-neutral-800 ${
                isAlternating ? 'bg-neutral-100/70 dark:bg-[#0b0b0b]' : ''
              }`}
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Left Column: Member Name & Visual Emphasis */}
                  <div className="lg:col-span-4 min-w-0 lg:sticky lg:top-24">
                    <Reveal y={14} duration={0.88}>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-display text-sm font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 tabular-nums">
                          {formattedIndex} / {String(TEAM_ROSTER.length).padStart(2, '0')}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 max-w-10 bg-neutral-300 dark:bg-neutral-800"
                        />
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl lg:text-[1.75rem] leading-tight font-bold tracking-tight text-neutral-950 dark:text-white break-words mb-4">
                        {member.name}
                      </h2>

                      <div className="pt-4 border-t border-neutral-300 dark:border-neutral-800 space-y-2">
                        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                          {member.role || 'Role / Position Pending'}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500">
                          {TEAM_INFO.fullName} · {TEAM_INFO.location}
                        </p>
                      </div>
                    </Reveal>
                  </div>

                  {/* Right Column: Larger Balanced Area for Picture & Description */}
                  <div className="lg:col-span-8 min-w-0">
                    <Reveal y={18} scale={0.99} duration={0.96} delay={0.08}>
                      <RevealGroup
                        stagger={0.14}
                        delayChildren={0.08}
                        className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-6 sm:p-8 shadow-xs dark:shadow-none"
                      >
                        {/* Member Portrait Frame */}
                        <RevealItem
                          y={14}
                          duration={0.88}
                          className="md:col-span-6 min-w-0 w-full relative aspect-[4/3] overflow-hidden border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950"
                        >
                          {member.imageUrl ? (
                            <img
                              src={member.imageUrl}
                              alt={member.name}
                              referrerPolicy="no-referrer"
                              className={`absolute inset-0 w-full h-full object-cover ${
                                member.imagePositionClass ?? 'object-[50%_18%]'
                              }`}
                            />
                          ) : (
                            <div className="absolute inset-0 flex flex-col justify-between p-5">
                              <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-600 tabular-nums">
                                <span>{formattedIndex}</span>
                                <span>Portrait Pending</span>
                              </div>

                              <div className="flex flex-col items-center justify-center text-center my-auto py-4">
                                <div className="w-14 h-14 border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-600 mb-3">
                                  <User className="w-6 h-6" aria-hidden="true" />
                                </div>
                                <p className="text-xs text-neutral-600 dark:text-neutral-500">
                                  Member photograph reserved
                                </p>
                              </div>

                              <div className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-600">
                                <span>{member.name}</span>
                                <span className="tabular-nums">4:3</span>
                              </div>
                            </div>
                          )}
                        </RevealItem>

                        {/* Member Description & Focus */}
                        <RevealItem
                          y={14}
                          duration={0.88}
                          className="md:col-span-6 min-w-0 flex flex-col justify-between py-1"
                        >
                          <div>
                            <p className="font-display text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500 mb-3">
                              Member Profile
                            </p>
                            <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white mb-4">
                              Background &amp; Contributions
                            </h3>
                            <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                              {member.bio ||
                                `Biography pending for ${member.name}. This space is reserved for engineering focus, technical responsibilities, and personal contributions to ${TEAM_INFO.fullName}.`}
                            </p>
                          </div>

                          <div className="mt-8 pt-5 border-t border-neutral-300 dark:border-neutral-900 flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
                            <span>Assigned Role</span>
                            <span className="font-medium text-neutral-900 dark:text-neutral-200">
                              {member.role || 'Pending'}
                            </span>
                          </div>
                        </RevealItem>
                      </RevealGroup>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. Intentional Next Page Bar */}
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
                  Get in Touch
                </p>
                <p className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                  Connect With {TEAM_INFO.fullName}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-11 items-center gap-2.5 px-6 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <span>Contact Us</span>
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
