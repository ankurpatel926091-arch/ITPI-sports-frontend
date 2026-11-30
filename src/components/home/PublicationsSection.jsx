import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
} from 'lucide-react';

const PUBLICATIONS = [
  {
    title: 'Sports Rules & Regulations',
    category: 'Competition Guide',
    description:
      'Review the rules, formats, and participation details for the sports and events.',
    to: '/sports',
    icon: BookOpen,
    accent: 'blue',
  },
  {
    title: 'Event Schedule',
    category: 'Programme',
    description:
      'Explore the three-day programme, including competitions, ceremonies, and fellowship events.',
    to: '/timeline',
    icon: CalendarDays,
    accent: 'blue',
  },
  {
    title: 'Participation Guidelines',
    category: 'Delegate Resources',
    description:
      'Find registration guidance, delegate requirements, fees, and other essential information.',
    to: '/guidelines',
    icon: ClipboardCheck,
    accent: 'red',
  },
];

export default function PublicationsSection() {
  return (
    <section
      id="publications"
      className="relative overflow-hidden border-b border-slate-200 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-red-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#0F3D8C]">
            <BookOpen className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>Official Documents</span>
          </div>

          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[48px]">
            Publications &amp; Resources
          </h2>

          <div className="mx-auto h-1.5 w-24 rounded-full bg-gradient-to-r from-[#DC2626] to-[#0F3D8C]" />

          <p className="mx-auto max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm lg:text-base">
            Find the key information and official resources for delegates
            attending the 2nd ITPI National Sports Meet 2027.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {PUBLICATIONS.map((publication, index) => {
            const Icon = publication.icon;
            const isRed = publication.accent === 'red';

            return (
              <article
                key={publication.title}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl sm:p-6"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                      isRed
                        ? 'border-red-200 bg-red-50 text-[#DC2626]'
                        : 'border-blue-200 bg-blue-50 text-[#0F3D8C]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-300">
                    0{index + 1}
                  </span>
                </div>

                <span
                  className={`mb-2 text-[10px] font-extrabold uppercase tracking-widest ${
                    isRed ? 'text-[#DC2626]' : 'text-[#0F3D8C]'
                  }`}
                >
                  {publication.category}
                </span>
                <h3 className="text-base font-extrabold leading-snug text-slate-900 sm:text-lg">
                  {publication.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {publication.description}
                </p>

                <Link
                  to={publication.to}
                  className="mt-5 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-bold text-[#0F3D8C] transition-colors hover:text-[#DC2626] sm:text-sm"
                >
                  <span>View resource</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
