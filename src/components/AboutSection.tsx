import { ArrowRight, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { PageId, TEAM_INFO } from '../data/teamData';
import { FractureLogo } from './FractureLogo';
import { FRAMER_EASE, Reveal, RevealGroup, RevealItem } from './Reveal';

interface AboutSectionProps {
  onNavigate: (pageId: PageId) => void;
}

const CORE_PILLARS = [
  {
    number: '01',
    title: 'Engineering Rigor',
    description:
      'We use CAD to design our robot, carefully select and order parts, and oversee assembly and testing. This process helps us identify improvements and turn our designs into reliable competition-ready systems.',
  },
  {
    number: '02',
    title: 'Collaborative Focus',
    description:
      'Our mechanical and coding teams work together to program and test the robot’s sensors. By combining hardware design with autonomous and tele-operated programming, we ensure each system works together as intended.',
  },
  {
    number: '03',
    title: 'FIRST Ethos',
    description:
      'We practice Gracious Professionalism through community outreach, sponsorship efforts, and connections with other teams at competitions. These efforts help us strengthen the FIRST community and promote STEM engagement.',
  },
] as const;

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <div className="transition-colors duration-200">
      {/* 1. Page Header Banner */}
      <section className="border-b border-neutral-300 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: FRAMER_EASE }}
              className="text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-neutral-400 mb-4"
            >
              {TEAM_INFO.fullName} · {TEAM_INFO.organization}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.92, delay: 0.1, ease: FRAMER_EASE }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white mb-6 text-balance"
            >
              About Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.92, delay: 0.2, ease: FRAMER_EASE }}
              className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300"
            >
              Based in {TEAM_INFO.location}, {TEAM_INFO.fullName} is a FIRST Tech Challenge
              robotics team dedicated to clean engineering, disciplined teamwork, and
              competitive excellence.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. Designated Team Photo Composition with Centered Fracture Logo */}
      <section className="border-b border-neutral-300 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#0b0b0b]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal y={14} duration={0.88}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-display text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-500">
                    01 · Team Photograph
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-px w-10 bg-neutral-300 dark:bg-neutral-800"
                  />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
                  Identity &amp; Team Portrait
                </h2>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                {TEAM_INFO.location}
              </p>
            </div>
          </Reveal>

          <Reveal y={18} scale={0.985} duration={1.05} delay={0.08}>
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.045] dark:opacity-[0.07]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />

              {/* Subtle architectural corner ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-neutral-500/60 dark:border-neutral-500/50 z-10"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-neutral-500/60 dark:border-neutral-500/50 z-10"
              />

              {TEAM_INFO.teamPhotoUrl ? (
                <>
                  <img
                    src={TEAM_INFO.teamPhotoUrl}
                    alt="Fracture #37687 FTC Robotics team"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/35"
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
                  <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Team Photograph — Space Reserved</span>
                    </span>
                    <span className="hidden sm:inline tabular-nums">21:9</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-neutral-400 dark:text-neutral-500">
                    <span>{TEAM_INFO.fullName} · {TEAM_INFO.location}</span>
                    <span>Team photo pending</span>
                  </div>
                </div>
              )}

              {/* Centered Fracture Logo Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
                <Reveal delay={0.28} y={10} scale={0.97} duration={0.85}>
                  <div className="flex flex-col items-center gap-3 bg-white/95 dark:bg-[#080808]/95 border-[1.5px] border-neutral-500 dark:border dark:border-neutral-700 p-4 sm:p-5 shadow-md">
                    <FractureLogo size="lg" />
                    <span className="font-display text-xs font-semibold tracking-[0.16em] uppercase text-neutral-950 dark:text-white">
                      {TEAM_INFO.fullName}
                    </span>
                  </div>
                </Reveal>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Team Introduction & Background */}
      <section className="border-b border-neutral-300 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <Reveal y={14} duration={0.88}>
                <div className="flex items-center gap-3 mb-3">
                  <p className="font-display text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-500">
                    02 · Introduction &amp; Background
                  </p>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 max-w-12 bg-neutral-300 dark:bg-neutral-800"
                  />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white mb-6">
                  Who We Are
                </h2>
              </Reveal>

              <RevealGroup
                stagger={0.11}
                delayChildren={0.1}
                className="border-t border-b border-neutral-300 dark:border-neutral-800 divide-y divide-neutral-300 dark:divide-neutral-800 text-sm"
              >
                <RevealItem y={10} duration={0.8}>
                  <div className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="text-neutral-500 dark:text-neutral-400">Team</dt>
                    <dd className="font-display font-semibold text-neutral-950 dark:text-white tabular-nums">
                      {TEAM_INFO.fullName}
                    </dd>
                  </div>
                </RevealItem>
                <RevealItem y={10} duration={0.8}>
                  <div className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="text-neutral-500 dark:text-neutral-400">Organization</dt>
                    <dd className="font-medium text-neutral-950 dark:text-white">
                      {TEAM_INFO.organization}
                    </dd>
                  </div>
                </RevealItem>
                <RevealItem y={10} duration={0.8}>
                  <div className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="text-neutral-500 dark:text-neutral-400">Location</dt>
                    <dd className="font-medium text-neutral-950 dark:text-white">
                      {TEAM_INFO.location}
                    </dd>
                  </div>
                </RevealItem>
                <RevealItem y={10} duration={0.8}>
                  <div className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="text-neutral-500 dark:text-neutral-400">Founding Season</dt>
                    <dd
                      className={`tabular-nums ${
                        TEAM_INFO.foundingSeason
                          ? 'font-medium text-neutral-950 dark:text-white'
                          : 'text-neutral-500 dark:text-neutral-400'
                      }`}
                    >
                      {TEAM_INFO.foundingSeason || 'Pending'}
                    </dd>
                  </div>
                </RevealItem>
              </RevealGroup>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <Reveal y={16} delay={0.1} duration={0.94}>
                <div className="relative border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-50 dark:bg-[#0d0d0d] p-7 sm:p-9">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-neutral-950 dark:border-white"
                  />
                  <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white pb-4 mb-4 border-b border-neutral-300 dark:border-neutral-800">
                    Our Team
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-400">
                    {TEAM_INFO.intro ||
                      'Team introduction pending. Space reserved for the full story of how Fracture #37687 formed in Round Rock, Texas, our engineering roots, and our progression through FIRST Tech Challenge.'}
                  </p>
                </div>
              </Reveal>

              {/* Secondary Visual Space: Workshop / Build Environment */}
              <Reveal y={18} scale={0.985} delay={0.18} duration={1.05}>
                <figure className="border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 overflow-hidden">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    {TEAM_INFO.workshopPhotoUrl ? (
                      <img
                        src={TEAM_INFO.workshopPhotoUrl}
                        alt={
                          TEAM_INFO.workshopPhotoCaption ||
                          'Fracture #37687 engineering workspace'
                        }
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-between p-6">
                        <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                          <span className="inline-flex items-center gap-2 font-medium">
                            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Workshop / Build Space Photograph — Pending</span>
                          </span>
                          <span className="tabular-nums">4:3</span>
                        </div>
                        <p className="text-xs text-neutral-400 dark:text-neutral-500">
                          Reserved for build-space, prototyping, or competition pit
                          photography.
                        </p>
                      </div>
                    )}
                  </div>
                  {TEAM_INFO.workshopPhotoUrl && TEAM_INFO.workshopPhotoCaption && (
                    <figcaption className="border-t-[1.5px] border-neutral-400 dark:border-t dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] px-5 py-3.5 text-xs font-medium text-neutral-700 dark:text-neutral-400">
                      {TEAM_INFO.workshopPhotoCaption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Mission & Core Values — Asymmetric Exodus-Inspired Architectural Composition */}
      <section className="relative overflow-hidden border-b border-neutral-300 dark:border-neutral-800 bg-neutral-100/70 dark:bg-[#070707]">
        {/* Restrained architectural grid surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Title + Framed Mission Statement */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <RevealGroup stagger={0.14} delayChildren={0.05}>
                <RevealItem y={14} duration={0.88}>
                  <div className="flex items-center gap-3 mb-4">
                    <p className="font-display text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-500">
                      03 · Mission &amp; Principles
                    </p>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 max-w-12 bg-neutral-300 dark:bg-neutral-800"
                    />
                  </div>
                </RevealItem>

                <RevealItem y={16} duration={0.95}>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight text-neutral-950 dark:text-white leading-tight mb-8 text-balance">
                    Mission &amp; Values
                  </h2>
                </RevealItem>

                <RevealItem y={16} duration={0.95}>
                  <div className="relative border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0d0d0d] p-7 sm:p-8 shadow-xs dark:shadow-none">
                    {/* Precision drafting corner ticks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-neutral-950 dark:border-white"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-neutral-950 dark:border-white"
                    />

                    <p className="text-base sm:text-[1.0625rem] leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {TEAM_INFO.mission ||
                        'Mission statement pending. Space reserved for Fracture #37687’s core team objectives, community outreach goals, and engineering philosophy.'}
                    </p>
                  </div>
                </RevealItem>
              </RevealGroup>
            </div>

            {/* Right Column: Layered Architectural Value Rows */}
            <div className="lg:col-span-7">
              <Reveal y={18} delay={0.12} duration={0.98}>
                <RevealGroup
                  stagger={0.18}
                  delayChildren={0.12}
                  className="border-[1.5px] border-neutral-400 dark:border dark:border-neutral-800 bg-white dark:bg-[#0c0c0c] divide-y-[1.5px] divide-neutral-300 dark:divide-y dark:divide-neutral-800 shadow-xs dark:shadow-none"
                >
                  {CORE_PILLARS.map((pillar) => (
                    <RevealItem
                      key={pillar.number}
                      y={16}
                      duration={0.92}
                      className="group p-7 sm:p-9 transition-colors duration-300 hover:bg-neutral-50/90 dark:hover:bg-[#121212]"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start">
                        <div className="sm:col-span-3 flex sm:flex-col items-center sm:items-start justify-between gap-3">
                          <span className="font-display text-2xl sm:text-3xl font-normal text-neutral-400 dark:text-neutral-600 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors duration-300 tabular-nums">
                            {pillar.number}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-10 bg-neutral-300 dark:bg-neutral-700 group-hover:bg-neutral-950 dark:group-hover:bg-white scale-x-75 group-hover:scale-x-100 origin-left transition-all duration-500"
                          />
                        </div>

                        <div className="sm:col-span-9 min-w-0">
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-neutral-950 dark:text-white mb-2.5">
                            {pillar.title}
                          </h3>
                          <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Intentional Next Page Bar */}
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
                  Continue Exploring
                </p>
                <p className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                  Meet the Members Behind {TEAM_INFO.fullName}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('roster')}
                  className="inline-flex h-11 items-center gap-2.5 px-6 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <span>Team Roster</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-11 items-center gap-2 px-5 border-[1.5px] border-neutral-400 dark:border dark:border-neutral-700 bg-white dark:bg-transparent text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:border-neutral-950 dark:hover:border-white transition-colors cursor-pointer"
                >
                  <span>Contact Us</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
