import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronUp,
  Compass,
  Copy,
  Download,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Printer,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  note: string;
}

interface SkillCategory {
  title: string;
  subtitle: string;
  items: string[];
}

interface TechnicalSkillItem {
  name: string;
  context: string;
  status: string;
}

interface InterestItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Education' },
  { id: 'capabilities', label: 'Skills' },
  { id: 'credentials', label: 'Certifications' },
  { id: 'interests', label: 'Interests' },
  { id: 'reach-out', label: 'Contact' },
];

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'HRM Certificate',
    issuer: 'Coursera',
    category: 'Human Resource Management',
    note: 'Foundational human resource management concepts and workforce practices.',
  },
  {
    title: 'Digital Marketing',
    issuer: 'atingi',
    category: 'Digital Marketing',
    note: 'Core digital marketing principles and online audience engagement.',
  },
  {
    title: 'Conflict Management and Resolution',
    issuer: 'atingi',
    category: 'Workplace & Leadership',
    note: 'Structured approaches to resolving disagreements and maintaining team alignment.',
  },
  {
    title: 'Digital Safety and Security',
    issuer: 'atingi',
    category: 'Digital Operations',
    note: 'Safe digital practices, data awareness, and online security fundamentals.',
  },
  {
    title: 'Interpersonal Communication',
    issuer: 'atingi',
    category: 'Communication',
    note: 'Clear, empathetic, and structured interpersonal communication in professional settings.',
  },
  {
    title: 'Diploma Course in HRM',
    issuer: 'Udemy',
    category: 'Human Resource Management',
    note: 'Structured diploma-level coursework covering human resource administration.',
  },
  {
    title: 'Introduction of Entrepreneurship',
    issuer: 'Udemy',
    category: 'Business & Strategy',
    note: 'Fundamentals of business creation, value proposition, and venture planning.',
  },
  {
    title: 'Time Management',
    issuer: 'Udemy',
    category: 'Productivity & Execution',
    note: 'Prioritization, scheduling, and consistent task execution under deadlines.',
  },
  {
    title: 'Vibe Coding Participant',
    issuer: 'Cero.ai',
    category: 'AI & Modern Workflows',
    note: 'Hands-on participation in AI-assisted building and rapid prototyping.',
  },
  {
    title: 'Event Coordination Certificate',
    issuer: 'PTTA Federation',
    category: 'Event Coordination',
    note: 'Recognized for coordinating and managing federation event operations.',
  },
  {
    title: 'Sports Mania 4.0 — Event Coordination',
    issuer: 'Wissen Student Organisation',
    category: 'Event Coordination',
    note: 'Coordinated schedules, participant flow, and ground execution for Sports Mania 4.0.',
  },
  {
    title: 'Sports Mania 5.0 — Event Coordination',
    issuer: 'Wissen Student Organisation',
    category: 'Event Coordination',
    note: 'Assisted in organizing and coordinating multi-sport activities for Sports Mania 5.0.',
  },
  {
    title: 'Chatra Sansad 2025',
    issuer: 'Event Participation & Coordination',
    category: 'Leadership & Forums',
    note: 'Participated in and supported structured forum proceedings for Chatra Sansad 2025.',
  },
  {
    title: 'Reimagine — Event Coordination',
    issuer: 'Event Organizing Team',
    category: 'Event Coordination',
    note: 'Contributed to planning, logistics, and smooth coordination for Reimagine.',
  },
  {
    title: 'Youth Vibe — Event Coordination',
    issuer: 'Event Organizing Team',
    category: 'Event Coordination',
    note: 'Supported coordination, operations, and team alignment during Youth Vibe.',
  },
  {
    title: 'Event Management Certificates',
    issuer: 'Campus & Student Initiatives',
    category: 'Event Coordination',
    note: 'Additional certificates earned across event planning, coordination, and execution.',
  },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Business Analysis & Decision Making',
    subtitle: 'Structured problem framing, sound judgment, and goal-driven execution',
    items: [
      'Decision Making',
      'Business Analysis Fundamentals',
      'Requirement & Situation Assessment',
      'Prioritization & Trade-off Evaluation',
      'Process Coordination',
      'Stakeholder Alignment',
    ],
  },
  {
    title: 'Event & Task Coordination',
    subtitle: 'Reliable ground execution, logistics tracking, and team follow-through',
    items: [
      'Event Coordination',
      'Professional Task Execution',
      'Time Management',
      'Team Collaboration',
      'Schedule & Workflow Tracking',
      'On-Ground Problem Resolution',
    ],
  },
  {
    title: 'Communication & Influence',
    subtitle: 'Clear alignment across peers, leads, participants, and stakeholders',
    items: [
      'Professional Communication',
      'Interpersonal Communication',
      'Manipulation & Persuasion Awareness',
      'Conflict Management & Resolution',
      'Active Listening',
      'Presentation & Briefing Clarity',
    ],
  },
  {
    title: 'Business Administration & Growth',
    subtitle: 'Core management principles, HR fundamentals, and market outreach',
    items: [
      'Business Administration',
      'Human Resource Management (HRM)',
      'Digital Marketing Fundamentals',
      'Entrepreneurship Basics',
      'Documentation & Record Keeping',
      'Accountability & Ownership',
    ],
  },
];

const TECHNICAL_SKILLS: TechnicalSkillItem[] = [
  {
    name: 'Spreadsheet & Data Organization',
    context: 'Tracking schedules, lists, and structured operational notes',
    status: 'Core Tool',
  },
  {
    name: 'Office & Documentation Tools',
    context: 'Preparing reports, summaries, and clean business documents',
    status: 'Core Tool',
  },
  {
    name: 'Digital Marketing & Outreach',
    context: 'Supporting campaign awareness and audience communication',
    status: 'Certified',
  },
  {
    name: 'AI-Assisted Workflows (Vibe Coding)',
    context: 'Exploring AI tools and rapid workflow building with Cero.ai',
    status: 'Explored',
  },
  {
    name: 'Digital Safety & Security Practices',
    context: 'Safe online handling and account/information hygiene',
    status: 'Certified',
  },
  {
    name: 'Analytics & CRM Platforms',
    context: 'Building practical business analysis and data reporting skills',
    status: 'Learning Track',
  },
];

const ACHIEVEMENTS_AND_LEARNING = [
  {
    title: 'Consistent Event & Campus Leadership',
    detail:
      'Earned event coordination recognition across Sports Mania 4.0, Sports Mania 5.0, PTTA Federation, Chatra Sansad 2025, Reimagine, and Youth Vibe alongside leadership and coordination roles with Wissen at Lovely Professional University.',
  },
  {
    title: 'Decisive & Dependable Task Ownership',
    detail:
      'Known among peers and organizers for stepping up on time-sensitive tasks, making practical decisions under pressure, and keeping coordinated activities moving smoothly.',
  },
  {
    title: 'Cross-Disciplinary Skill Building',
    detail:
      'Completed structured learning in HRM, digital marketing, entrepreneurship, conflict resolution, interpersonal communication, time management, and AI-assisted building.',
  },
  {
    title: 'Clear & Adaptable Communication',
    detail:
      'Communicates clearly in professional and team settings, navigates differing viewpoints constructively, and adapts quickly as requirements evolve.',
  },
];

const INTERESTS: InterestItem[] = [
  {
    title: 'Business Analysis',
    description: 'Breaking down business problems, clarifying workflows, and translating needs into practical action plans.',
    icon: TrendingUp,
  },
  {
    title: 'Event & Operations Management',
    description: 'Coordinating multi-person schedules, timelines, and live event logistics from planning to wrap-up.',
    icon: Calendar,
  },
  {
    title: 'Strategic Decision Making',
    description: 'Evaluating options clearly, weighing trade-offs, and committing to timely, structured choices.',
    icon: Target,
  },
  {
    title: 'Human Resources & People Ops',
    description: 'Supporting team dynamics, conflict resolution, and healthy workplace collaboration.',
    icon: Users,
  },
  {
    title: 'Digital Marketing & Growth',
    description: 'Understanding how clear messaging and digital channels attract and engage target audiences.',
    icon: Sparkles,
  },
  {
    title: 'Business Administration',
    description: 'Building organized habits around records, processes, and day-to-day operational reliability.',
    icon: ShieldCheck,
  },
];

const EXPERIENCE_HIGHLIGHTS = [
  'Coordinated event-related activities for Wissen, a student organisation at Lovely Professional University.',
  'Supported event planning and on-ground coordination to help deliver student-focused activities.',
  'Handled event-management and event-coordination responsibilities across student activities at Wissen, Lovely Professional University.',
];

export function App() {
  const [activeNav, setActiveNav] = useState<string>('overview');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [showTopBtn, setShowTopBtn] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [certFilter, setCertFilter] = useState<string>('All');

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});
  const [statusMessage, setStatusMessage] = useState<string>('');

  const certCategories = [
    'All',
    'Human Resource Management',
    'Event Coordination',
    'Digital Marketing',
    'Communication',
    'Business & Strategy',
  ];

  const filteredCertifications =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === certFilter);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 400);
      const offset = window.scrollY + 150;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && offset >= el.offsetTop && offset < el.offsetTop + el.offsetHeight) {
          setActiveNav(item.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-fade]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-5');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [certFilter]);

  const navigateTo = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const copyValue = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage('');

    const nextErrors: {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    } = {};

    if (!contactForm.name.trim()) nextErrors.name = 'Name is required.';
    if (!contactForm.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!contactForm.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!contactForm.message.trim()) nextErrors.message = 'Message cannot be empty.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(contactForm.subject.trim());
    const body = encodeURIComponent(
      `Name: ${contactForm.name.trim()}\nEmail: ${contactForm.email.trim()}\n\n${contactForm.message.trim()}`
    );

    setStatusMessage('Opening your email app addressed to sunnypalta2@gmail.com.');
    window.location.href = `mailto:sunnypalta2@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] antialiased selection:bg-[#D1FAE5] selection:text-[#143A31]">
      <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigateTo('overview')}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#143A31] bg-[#143A31] text-sm font-bold tracking-widest text-[#FAF9F6]">
              SP
            </span>
            <div>
              <span className="block text-base font-bold tracking-tight text-[#143A31]">
                Sunny Palta
              </span>
              <span className="block text-xs font-medium text-stone-500">
                Aspiring Business Analyst
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main Menu">
            {NAV_ITEMS.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#143A31] text-white'
                      : 'text-stone-600 hover:bg-stone-200/60 hover:text-[#143A31]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href="https://www.linkedin.com/in/sunny-palta-451829337"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-[#143A31] transition hover:border-[#143A31]"
            >
              <Globe className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#B45309] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#92400E]"
            >
              <Download className="h-4 w-4" />
              Curriculum Vitae
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white p-2 text-stone-700 md:hidden"
            aria-label="Toggle Menu"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {drawerOpen && (
          <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`rounded-lg px-3.5 py-2.5 text-left text-sm font-medium ${
                    activeNav === item.id
                      ? 'bg-[#143A31] text-white'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setResumeOpen(true);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#B45309] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Open / Print CV
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section
          id="overview"
          className="border-b border-stone-200 bg-gradient-to-br from-[#FAF9F6] via-[#F3F1EC] to-[#ECFDF5]/60 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="order-2 space-y-6 lg:order-1 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-800/20 bg-emerald-950/5 px-3.5 py-1.5 text-xs font-semibold text-[#143A31]">
                  <MapPin className="h-3.5 w-3.5 text-[#B45309]" />
                  Jamnagar, Gujarat • Lovely Professional University
                </div>

                <div className="space-y-3">
                  <h1 className="text-4xl font-extrabold tracking-tight text-[#143A31] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
                    Sunny Palta
                  </h1>
                  <p className="text-lg font-semibold text-[#B45309] sm:text-xl">
                    Aspiring Business Analyst • Event Management Head &amp; Operations Coordinator
                  </p>
                </div>

                <p className="max-w-2xl text-base leading-relaxed text-stone-600">
                  Diploma in Business Administration student at Lovely Professional University with experience in student-organisation event coordination and event-management responsibilities at Wissen. Interested in opportunities across business analysis, business administration, operations, management and event coordination.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => navigateTo('credentials')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#143A31] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E4D42]"
                  >
                    Explore Credentials
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-[#143A31] shadow-2xs transition hover:border-[#143A31]"
                  >
                    <Download className="h-4 w-4 text-[#B45309]" />
                    Download Resume
                  </button>
                  <a
                    href="https://www.linkedin.com/in/sunny-palta-451829337"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-stone-700 hover:text-[#143A31]"
                  >
                    <Globe className="h-4 w-4 text-[#143A31]" />
                    LinkedIn
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-4 rounded-2xl border border-stone-200/90 bg-white/90 p-4 shadow-2xs">
                  <div>
                    <p className="text-xl font-extrabold text-[#143A31] sm:text-2xl">16+</p>
                    <p className="text-xs font-medium text-stone-500">Certificates &amp; Events</p>
                  </div>
                  <div className="border-x border-stone-200 px-3">
                    <p className="text-xl font-extrabold text-[#143A31] sm:text-2xl">7.20 / 10</p>
                    <p className="text-xs font-medium text-stone-500">Current CGPA (5th Sem)</p>
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-[#143A31] sm:text-2xl">60%</p>
                    <p className="text-xs font-medium text-stone-500">Class X Score</p>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <div className="relative mx-auto max-w-sm">
                  <div className="overflow-hidden rounded-3xl border-4 border-white bg-stone-200 shadow-xl shadow-stone-900/10">
                    <div className="aspect-[4/5] w-full">
                      {!imgFailed ? (
                        <img
                          src="./sunny-portrait.jpeg"
                          alt="Sunny Palta"
                          onError={() => setImgFailed(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#143A31] to-[#065F46] p-6 text-center text-white">
                          <span className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-white/10 text-2xl font-bold">
                            SP
                          </span>
                          <p className="text-lg font-bold">Sunny Palta</p>
                          <p className="mt-1 text-xs text-emerald-100">
                            Jamnagar, Gujarat • LPU
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-xs">
                    <div>
                      <p className="text-xs font-bold text-[#143A31]">Sunny Palta</p>
                      <p className="text-[11px] text-stone-500">
                        Event Management Head • Wissen, LPU
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-[#B45309]">
                      Grad 2029
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-stone-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-fade
              className="grid grid-cols-1 gap-10 opacity-0 translate-y-5 transition-all duration-700 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                  About Profile
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#143A31] sm:text-4xl">
                  Structured decision-making and reliable event execution.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  Diploma in Business Administration student at Lovely Professional University (5th Semester, CGPA 7.20/10, Expected Graduation 2029) with experience leading event coordination at Wissen.
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-stone-700 lg:col-span-7">
                <p>
                  I am <strong>Sunny Palta</strong> from <strong>Jamnagar, Gujarat</strong>, currently pursuing a Diploma in Business Administration at <strong>Lovely Professional University</strong>. I bring practical experience in student-organisation event coordination and event-management responsibilities as <strong>Event Management Head / Event Coordinator</strong> at <strong>Wissen</strong>.
                </p>
                <p>
                  I enjoy organizing schedules, aligning team tasks, making clear decisions, and coordinating smooth on-ground operations across events such as Sports Mania 4.0, Sports Mania 5.0, PTTA Federation events, Chatra Sansad 2025, Reimagine, and Youth Vibe.
                </p>
                <p>
                  Alongside campus coordination, I have completed learning and certifications across Human Resource Management (Coursera and Udemy), digital marketing, conflict management and resolution, digital safety and security, interpersonal communication (atingi), introduction of entrepreneurship, time management (Udemy), and AI-assisted building with Cero.ai.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-5 w-5 text-[#143A31]" />
                  <h3 className="text-lg font-bold text-[#143A31]">
                    Event Management Head / Event Coordinator — Wissen, Lovely Professional University
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#B45309]">
                  Student Organisation Experience
                </span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
                {EXPERIENCE_HIGHLIGHTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#143A31]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="academics" className="border-b border-stone-200 bg-[#FAF9F6] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-fade
              className="max-w-2xl opacity-0 translate-y-5 transition-all duration-700"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Academic Background
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#143A31] sm:text-4xl">
                Education
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Business administration coursework at Lovely Professional University and secondary schooling at Kendriya Vidyalaya, CBSE.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div
                data-fade
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs opacity-0 translate-y-5 transition-all duration-700 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#143A31]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#143A31]">
                    CGPA: 7.20 / 10
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#143A31]">
                  Diploma in Business Administration
                </h3>
                <p className="mt-1 text-sm font-medium text-stone-700">
                  Lovely Professional University
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4 text-xs font-medium text-stone-500">
                  <span>5th Semester</span>
                  <span>•</span>
                  <span>Expected Graduation: 2029</span>
                </div>
              </div>

              <div
                data-fade
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs opacity-0 translate-y-5 transition-all duration-700 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-[#B45309]">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-[#B45309]">
                    Score: 60%
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#143A31]">
                  Class X (Secondary School)
                </h3>
                <p className="mt-1 text-sm font-medium text-stone-700">
                  Kendriya Vidyalaya, CBSE
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4 text-xs font-medium text-stone-500">
                  <span>CBSE</span>
                  <span>•</span>
                  <span>60%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="border-b border-stone-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-fade
              className="max-w-2xl opacity-0 translate-y-5 transition-all duration-700"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Capabilities &amp; Tools
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#143A31] sm:text-4xl">
                Core &amp; Technical Skills
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Practical strengths across decision-making, event &amp; task coordination, time management, communication, and workplace tools.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  data-fade
                  className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6 opacity-0 translate-y-5 transition-all duration-700 hover:border-stone-300 hover:bg-white hover:shadow-sm"
                >
                  <h3 className="text-lg font-bold text-[#143A31]">{category.title}</h3>
                  <p className="mt-1 text-xs text-stone-500">{category.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              data-fade
              className="mt-10 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6 opacity-0 translate-y-5 transition-all duration-700 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#143A31]">
                  Digital &amp; Technical Capabilities
                </h3>
                <p className="mt-1 text-xs text-stone-600">
                  Focused on coursework, event coordination workflows, and active learning areas.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TECHNICAL_SKILLS.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-stone-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#143A31]">{tech.name}</h4>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#143A31]">
                        {tech.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">{tech.context}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="credentials"
          className="border-b border-stone-200 bg-[#FAF9F6] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                  Certifications &amp; Events
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#143A31] sm:text-4xl">
                  Certifications &amp; Event Coordination
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-stone-600">
                  Certificates and event coordination milestones across Coursera, atingi, Udemy, Cero.ai, PTTA Federation, and campus initiatives.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {certCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCertFilter(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      certFilter === cat
                        ? 'bg-[#143A31] text-white'
                        : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-[#143A31]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCertifications.map((cert) => (
                <div
                  key={`${cert.title}-${cert.issuer}`}
                  data-fade
                  className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-2xs opacity-0 translate-y-5 transition-all duration-500 hover:border-emerald-300 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                        <Award className="h-4 w-4" />
                        {cert.issuer}
                      </span>
                      <span className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
                        {cert.category}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#143A31]">{cert.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">{cert.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="interests" className="border-b border-stone-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-fade
              className="max-w-2xl opacity-0 translate-y-5 transition-all duration-700"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Growth &amp; Focus Areas
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#143A31] sm:text-4xl">
                Achievements, Learning &amp; Interests
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {ACHIEVEMENTS_AND_LEARNING.map((item) => (
                <div
                  key={item.title}
                  data-fade
                  className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-5 opacity-0 translate-y-5 transition-all duration-700"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#143A31]" />
                    <div>
                      <h3 className="text-base font-bold text-[#143A31]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INTERESTS.map((interest) => {
                const IconComponent = interest.icon;
                return (
                  <div
                    key={interest.title}
                    data-fade
                    className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs opacity-0 translate-y-5 transition-all duration-700 hover:border-stone-300 hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-[#143A31]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#143A31]">{interest.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {interest.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="reach-out" className="bg-[#FAF9F6] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#143A31] sm:text-4xl">
                Connect with Sunny Palta
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Interested in opportunities across business analysis, business administration, operations, management and event coordination.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#143A31]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-stone-500">Email</p>
                        <a
                          href="mailto:sunnypalta2@gmail.com"
                          className="text-sm font-bold text-[#143A31] hover:underline"
                        >
                          sunnypalta2@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('sunnypalta2@gmail.com', 'email')}
                      className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-50"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedKey === 'email' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#143A31]">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-stone-500">Phone</p>
                        <a
                          href="tel:+919429296163"
                          className="text-sm font-bold text-[#143A31] hover:underline"
                        >
                          +91 9429296163
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('9429296163', 'phone')}
                      className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-50"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/sunny-palta-451829337"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition hover:border-[#143A31]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#143A31]">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-stone-500">LinkedIn</p>
                      <p className="text-sm font-bold text-[#143A31]">
                        linkedin.com/in/sunny-palta-451829337
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-stone-400" />
                </a>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-[#B45309]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-stone-500">Location</p>
                      <p className="text-sm font-bold text-[#143A31]">Jamnagar, Gujarat</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs lg:col-span-7 sm:p-8">
                <h3 className="text-lg font-bold text-[#143A31]">Send a Message</h3>
                <p className="mt-1 text-xs text-stone-500">
                  Compose an email directly to Sunny Palta via your default mail client.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="s-name" className="block text-xs font-semibold text-stone-700">
                        Your Name
                      </label>
                      <input
                        id="s-name"
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#143A31] focus:outline-none"
                        placeholder="Full name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="s-email" className="block text-xs font-semibold text-stone-700">
                        Your Email
                      </label>
                      <input
                        id="s-email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#143A31] focus:outline-none"
                        placeholder="name@company.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="s-subject" className="block text-xs font-semibold text-stone-700">
                      Subject
                    </label>
                    <input
                      id="s-subject"
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#143A31] focus:outline-none"
                      placeholder="Role opportunity or event inquiry"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="s-message" className="block text-xs font-semibold text-stone-700">
                      Message
                    </label>
                    <textarea
                      id="s-message"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#143A31] focus:outline-none"
                      placeholder="Write your message..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {statusMessage && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-[#143A31]">
                      {statusMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#143A31] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1E4D42]"
                  >
                    <Send className="h-4 w-4" />
                    Send Email
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-stone-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© {new Date().getFullYear()} Sunny Palta. All rights reserved.</p>
          <p>Jamnagar, Gujarat • sunnypalta2@gmail.com • +91 9429296163</p>
        </div>
      </footer>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#143A31] text-white shadow-lg transition hover:bg-[#1E4D42]"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}

      {resumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <h3 className="text-2xl font-extrabold text-[#143A31]">SUNNY PALTA</h3>
                <p className="text-xs font-medium text-stone-600">
                  Jamnagar, Gujarat | +91 9429296163 | sunnypalta2@gmail.com
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#B45309]">
                  linkedin.com/in/sunny-palta-451829337
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close CV preview"
                className="rounded-lg border border-stone-200 p-2 text-stone-600 hover:bg-stone-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm text-stone-700">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#143A31]">
                  Professional Summary
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  Diploma in Business Administration student at Lovely Professional University with experience in student-organisation event coordination and event-management responsibilities at Wissen. Interested in opportunities across business administration, operations, management and event coordination.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#143A31]">
                  Education
                </h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  <li>
                    Diploma in Business Administration | Lovely Professional University — 5th Semester | CGPA: 7.20/10 | Expected Graduation: 2029
                  </li>
                  <li>
                    Class X | Kendriya Vidyalaya, CBSE — 60%
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#143A31]">
                  Experience &amp; Leadership
                </h4>
                <p className="mt-1.5 font-semibold text-stone-900">
                  Event Management Head / Event Coordinator | Student Organisation - Wissen, Lovely Professional University
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                  <li>
                    Coordinated event-related activities for Wissen, a student organisation at Lovely Professional University.
                  </li>
                  <li>
                    Supported event planning and on-ground coordination to help deliver student-focused activities.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#143A31]">
                  Key Skills
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  Decision Making, Event &amp; Task Coordination, Time Management, Professional &amp; Interpersonal Communication, Conflict Management, Manipulation Awareness, Business Administration, HRM Fundamentals, Digital Marketing.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#143A31]">
                  Certifications &amp; Event Coordination
                </h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                  <li>Coursera: HRM Certificate</li>
                  <li>atingi: Digital Marketing; Conflict Management and Resolution; Digital Safety and Security; Interpersonal Communication</li>
                  <li>Udemy: Diploma Course in HRM; Introduction of Entrepreneurship; Time Management</li>
                  <li>Cero.ai: Vibe Coding Participant</li>
                  <li>Event Coordination &amp; Participation: PTTA Federation, Sports Mania 4.0, Sports Mania 5.0, Chatra Sansad 2025, Reimagine, Youth Vibe, and additional event management certificates</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-stone-200 pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full bg-[#143A31] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E4D42]"
              >
                <Printer className="h-4 w-4" />
                Print / Save as PDF
              </button>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;