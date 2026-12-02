import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Trophy, Download, UserPlus, FileText } from 'lucide-react';

// Exact Proposed 3-Day Program from Official ITPI National Sports Meet 2027 Brochure (Pages 12 & 13)
const PROGRAM_SCHEDULE = [
  {
    dayNumber: 'DAY 1',
    dayTitle: 'Friday, 8th January 2027',
    tagline: 'Welcome, Inauguration & Opening Competitions',
    events: [
      {
        time: '6:30 – 8:00 AM',
        title: 'Registration & Kit Distribution',
        desc: 'Reporting of contingents and distribution of participant kits',
        isHighlight: false,
      },
      {
        time: '8:00 – 9:00 AM',
        title: 'Breakfast',
        desc: 'Morning breakfast as per official itinerary',
        isHighlight: false,
      },
      {
        time: '9:00 – 10:00 AM',
        title: 'Opening Ceremony',
        desc: 'Welcome address, introduction of contingents, sports oath & meet declaration',
        isHighlight: false,
      },
      {
        time: '10:00 – 10:20 AM',
        title: 'Mashal Run (Torch Relay)',
        desc: 'Ceremonial lighting of the ITPI sports flame',
        isHighlight: false,
      },
      {
        time: '10:30 – 11:30 AM',
        title: 'Marathon',
        desc: 'Followed by refreshments',
        isHighlight: false,
      },
      {
        time: '11:30 AM – 1:00 PM',
        title: 'Opening Rounds',
        desc: 'Cricket, Chess, Carrom and Badminton',
        isHighlight: false,
      },
      {
        time: '1:00 – 2:00 PM',
        title: 'Lunch',
        desc: 'Official delegate fellowship lunch',
        isHighlight: true,
      },
      {
        time: '2:00 – 6:00 PM',
        title: 'League & Preliminary Rounds',
        desc: 'Cricket, Chess, Carrom and Badminton',
        isHighlight: false,
      },
      {
        time: '6:00 – 7:00 PM',
        title: 'Tea & Day Briefing',
        desc: 'Tea, fellowship and briefing for the following day',
        isHighlight: false,
      },
      {
        time: '7:30 – 9:00 PM',
        title: 'Dinner',
        desc: 'Evening dinner for all state contingents',
        isHighlight: true,
      },
    ],
  },
  {
    dayNumber: 'DAY 2',
    dayTitle: 'Saturday, 9th January 2027',
    tagline: 'Competitions & Fellowship',
    events: [
      {
        time: '6:30 – 7:30 AM',
        title: 'Breakfast & Golf Reporting',
        desc: 'Breakfast; early reporting for Golf participants',
        isHighlight: false,
      },
      {
        time: '7:30 AM onwards',
        title: 'Golf Tournament',
        desc: 'Opening round at the designated golf course',
        isHighlight: false,
      },
      {
        time: '8:00 AM – 1:00 PM',
        title: 'League Continuation & TT Start',
        desc: 'Cricket, Chess, Carrom & Badminton continue; Table Tennis commences',
        isHighlight: false,
      },
      {
        time: '1:00 – 2:00 PM',
        title: 'Lunch',
        desc: 'Official delegate fellowship lunch',
        isHighlight: true,
      },
      {
        time: '2:00 – 6:00 PM',
        title: 'Qualifying & Preliminary Rounds',
        desc: 'Continued league, preliminary and qualifying rounds across scheduled sports',
        isHighlight: false,
      },
      {
        time: '4:00 – 5:00 PM',
        title: 'Tug of War & Sudoku',
        desc: 'Informal activities for participants available between fixtures',
        isHighlight: false,
      },
      {
        time: '6:00 – 7:00 PM',
        title: 'Tea & Day 3 Fixtures',
        desc: 'Announcement of qualifying results and Day 3 fixtures',
        isHighlight: false,
      },
      {
        time: '7:30 – 9:00 PM',
        title: 'Dinner & Interaction',
        desc: 'Dinner and informal interaction among state contingents',
        isHighlight: true,
      },
    ],
  },
  {
    dayNumber: 'DAY 3',
    dayTitle: 'Sunday, 10th January 2027',
    tagline: 'Championships, Professional Meet & Celebrations',
    events: [
      {
        time: '6:30 – 7:30 AM',
        title: 'Breakfast',
        desc: 'Morning breakfast as per official itinerary',
        isHighlight: false,
      },
      {
        time: '7:30 AM – 12:30 PM',
        title: 'Semi-Finals & Golf Championship',
        desc: 'Semi-finals of Cricket, Badminton, Table Tennis & Carrom; concluding Chess & Golf championship round',
        isHighlight: false,
      },
      {
        time: '12:30 – 1:30 PM',
        title: 'Lunch',
        desc: 'Official delegate fellowship lunch',
        isHighlight: true,
      },
      {
        time: '1:30 – 5:00 PM',
        title: 'Championship Finals',
        desc: 'Finals of Cricket, Badminton, Table Tennis & Carrom; remaining fixtures',
        isHighlight: false,
      },
      {
        time: '5:00 – 5:30 PM',
        title: 'Tea & Refreshments',
        desc: 'Evening refreshments prior to the Planners Meet',
        isHighlight: false,
      },
      {
        time: '5:30 – 6:30 PM',
        title: 'Professional Meet of Planners',
        desc: 'Inter-chapter exchange on sports, wellness and active public spaces',
        isHighlight: false,
      },
      {
        time: '6:30 – 8:00 PM',
        title: 'Closing Ceremony & Prize Distribution',
        desc: 'Presentation of medals, trophies & awards; vote of thanks',
        isHighlight: false,
      },
      {
        time: '8:00 PM onwards',
        title: 'Gala Dinner & Fellowship Evening',
        desc: 'Grand celebratory dinner and fellowship evening',
        isHighlight: true,
      },
    ],
  },
];

export default function ScheduleTimelineSection() {
  return (
    <section id="timeline" className="bg-white text-slate-900 py-9 sm:py-12 border-b-2 border-slate-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-10 sm:mb-12">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-red-100 border border-red-200 text-[#DC2626] text-xs font-bold uppercase tracking-widest">
            <span>Official Schedule</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[48px] font-extrabold text-slate-900 tracking-tight leading-tight">
            Proposed 3-Day Program
          </h2>

          <div className="h-1.5 w-20 bg-gradient-to-r from-[#DC2626] to-[#0F3D8C] rounded-full mx-auto" />

          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
            From the opening Torch Relay to championship finals and professional fellowship conclave.
          </p>
        </div>

        {/* 3-Column Timeline Layout (Reference LAF 3.0 Architecture) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PROGRAM_SCHEDULE.map((day, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-5 sm:p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full justify-between"
            >
              <div>
                {/* Red Pill Header (Matching Reference Design) */}
                <div className="flex justify-center mb-5">
                  <div className="px-8 sm:px-10 py-2 sm:py-2.5 rounded-full bg-[#DC2626] text-white font-black text-sm tracking-widest uppercase shadow-md shadow-red-600/20 text-center">
                    {day.dayNumber}
                  </div>
                </div>

                {/* Day Subtitle Info */}
                <div className="text-center pb-4 mb-5 border-b border-slate-100 min-h-[50px] flex flex-col justify-center">
                  <span className="text-xs font-bold text-slate-800 block">
                    {day.dayTitle}
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5 leading-snug">
                    {day.tagline}
                  </span>
                </div>
              </div>

              {/* Timeline Items List - Evenly distributed across full card height */}
              <div className="flex-1 flex flex-col justify-between py-1 my-1">
                {day.events.map((event, eIdx) => (
                  <div
                    key={eIdx}
                    className="flex items-start gap-3 py-1.5 transition-all"
                  >
                    {/* Time Slot on Left */}
                    <div className="w-24 sm:w-26 shrink-0 text-left pt-0.5">
                      <span className="text-[11px] sm:text-xs font-bold leading-tight block text-slate-800">
                        {event.time}
                      </span>
                    </div>

                    {/* Timeline Dot & Vertical Connector */}
                    <div className="relative flex flex-col items-center self-stretch shrink-0 pt-1.5">
                      {/* Uniform Red Dot */}
                      <span className="w-2.5 h-2.5 rounded-full z-10 shrink-0 bg-[#DC2626] ring-4 ring-red-50" />
                      {/* Continuous vertical connector line */}
                      {eIdx < day.events.length - 1 && (
                        <span className="w-px bg-slate-200 flex-1 my-1" />
                      )}
                    </div>

                    {/* Event Title & Description on Right */}
                    <div className="flex-1 pb-1">
                      <h4 className="text-xs sm:text-[13px] font-bold leading-snug text-slate-900">
                        {event.title}
                      </h4>
                      {event.desc && (
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                          {event.desc}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Card Summary / Status Anchor */}
              <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#0F3D8C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                  {day.dayNumber === 'DAY 1' ? '8 Sessions • Opening Day' : day.dayNumber === 'DAY 2' ? '7 Sessions • Super Saturday' : '6 Sessions • Grand Finale'}
                </span>
                <span className="font-semibold text-slate-400">
                  {day.dayNumber === 'DAY 1' ? 'Inaugural Matches' : day.dayNumber === 'DAY 2' ? 'Semi-Final Stages' : 'Closing & Awards'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ========================================================
            ACTION CTA BAR (Exact Match to Reference Design)
        ======================================================== */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-center">
          
          {/* Button 1: Download Event Brochure */}
          <a
            href="/ITPI_Sports_Meet_Brochure_Edited_compressed%20(1).pdf"
            download="ITPI_Sports_Meet_Brochure_Edited_compressed (1).pdf"
            className="flex items-center gap-3.5 p-4 sm:p-5 rounded-lg bg-[#18181B] hover:bg-[#27272A] border border-white/10 shadow-md hover:shadow-xl transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Download className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider group-hover:text-amber-300 transition-colors">
                DOWNLOAD EVENT BROCHURE
              </span>
              <span className="block text-[11px] text-slate-400 font-medium truncate mt-0.5">
                Official 2027 Brochure &amp; Schedule PDF
              </span>
            </div>
          </a>

          {/* Button 2: Register Now (Center Red) */}
          <Link
            to="/register"
            className="flex items-center justify-between gap-3 p-4 sm:p-5 rounded-lg bg-[#DC2626] hover:bg-[#B70D2B] shadow-lg shadow-red-950/30 transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <UserPlus className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  REGISTER NOW
                </span>
                <span className="block text-[11px] text-red-100 font-medium truncate mt-0.5">
                  Secure Your Spot at ITPI Sports 2027
                </span>
              </div>
            </div>

            <div className="shrink-0 px-3 py-1.5 rounded-lg bg-white/15 border border-white/35 text-[10px] font-black text-white uppercase tracking-wider group-hover:bg-white group-hover:text-[#DC2626] transition-all">
              CLICK HERE
            </div>
          </Link>

          {/* Button 3: Championship Guidelines */}
          <Link
            to="/guidelines"
            className="flex items-center gap-3.5 p-4 sm:p-5 rounded-lg bg-[#18181B] hover:bg-[#27272A] border border-white/10 shadow-md hover:shadow-xl transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider group-hover:text-amber-300 transition-colors">
                CHAMPIONSHIP GUIDELINES
              </span>
              <span className="block text-[11px] text-slate-400 font-medium truncate mt-0.5">
                Official Rules, Eligibility &amp; Fee Norms
              </span>
            </div>
          </Link>

        </div>

        <p className="mt-5 text-center text-[11px] text-slate-500 font-medium">
          Note: As per the official brochure, the three-day programme is tentative and subject to change by the Organising Committee.
        </p>

      </div>
    </section>
  );
}
