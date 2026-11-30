import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Trophy, Users, Calendar, MapPin, ShieldCheck, CheckCircle2,
  ChevronRight, ArrowRight, AlertCircle, Shirt, Clock, Award,
  Activity, Sparkles, FileText, Footprints, Layers, ChevronLeft,
  Flame, Eye, CheckSquare
} from 'lucide-react';
import { TOURNAMENTS_DATA, TOURNAMENTS_LIST } from '../data/tournamentsData';
import HeritageCtaSection from '../components/common/HeritageCtaSection';
import lucknowMonuments from '../assets/images/lucknow_monuments.webp';

export default function TournamentDetailPage() {
  const { sportId } = useParams();
  const navigate = useNavigate();

  // Find sport by id, fallback to 'cricket-men'
  const sport = TOURNAMENTS_DATA[sportId] || TOURNAMENTS_DATA['cricket-men'];

  // Scroll to top on sport switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [sportId]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          1. HERO BANNER WITH VIBRANT SPORT BACKGROUND IMAGE
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-14 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        {/* Dynamic Background Image Container */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={sport.heroImage}
            alt={sport.name}
            className="w-full h-full object-cover object-center filter brightness-105 contrast-105"
          />
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/90 via-[#081A3A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/60 via-transparent to-black/20" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-blue-200/90 mb-4 drop-shadow-sm flex-wrap">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/tournaments" className="hover:text-amber-300 transition-colors">Tournaments</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-bold">{sport.shortName}</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-white text-xs font-black uppercase tracking-wider shadow-md ${sport.badgeColor || 'bg-[#DC2626]'}`}>
                <Trophy className="w-3.5 h-3.5" />
                <span>{sport.badge}</span>
              </span>
              <span className="px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-extrabold border border-white/20">
                {sport.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-lg">
              {sport.name}
            </h1>
            
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md max-w-2xl">
              {sport.tagline}
            </p>

            {/* Quick Metadata Chips */}
            <div className="flex flex-wrap items-center gap-3 pt-3 text-xs text-blue-100 font-semibold">
              <div className="flex items-center gap-2 bg-black/30 border border-white/15 px-3.5 py-2 rounded-xl backdrop-blur-xs shadow-xs">
                <Calendar className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{sport.dates}</span>
              </div>
              <div className="flex items-center gap-2 bg-black/30 border border-white/15 px-3.5 py-2 rounded-xl backdrop-blur-xs shadow-xs">
                <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                <span>{sport.venue}</span>
              </div>
              <div className="flex items-center gap-2 bg-black/30 border border-white/15 px-3.5 py-2 rounded-xl backdrop-blur-xs shadow-xs">
                <Users className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{sport.squadSize}</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          2. QUICK STAT MATRIX BAR
      ======================================================== */}
      <section className="bg-white border-b border-slate-200 shadow-xs relative z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="px-2 py-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Match Format</span>
              <span className="text-xs sm:text-sm font-extrabold text-slate-900 block mt-0.5 truncate" title={sport.format}>
                {sport.format}
              </span>
            </div>
            <div className="px-2 py-1 md:pl-6">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ball / Gear Specs</span>
              <span className="text-xs sm:text-sm font-extrabold text-[#0F3D8C] block mt-0.5 truncate" title={sport.ballType}>
                {sport.ballType}
              </span>
            </div>
            <div className="px-2 py-1 md:pl-6 pt-3 md:pt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Squad Limit</span>
              <span className="text-xs sm:text-sm font-extrabold text-emerald-700 block mt-0.5 truncate" title={sport.squadSize}>
                {sport.squadSize}
              </span>
            </div>
            <div className="px-2 py-1 md:pl-6 pt-3 md:pt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Governing Code</span>
              <span className="text-xs sm:text-sm font-extrabold text-[#DC2626] block mt-0.5 truncate" title={sport.governingRules}>
                {sport.governingRules}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. MAIN TOURNAMENT CONTENT DETAILS
      ======================================================== */}
      <div className="py-12 sm:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Left 8 Columns: Comprehensive Rules & Visual Cards */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* FEATURED VISUAL SPOTLIGHT CARD */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Column: Framed Sport Action Photo */}
                  <div className="md:col-span-5 flex flex-col items-center">
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 shadow-md border border-slate-200 group">
                      <img
                        src={sport.heroImage}
                        alt={`${sport.name} in action`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Badge Over Photo */}
                      <div className="absolute top-2.5 left-2.5 bg-black/70 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                        <Flame className="w-3 h-3 text-amber-400" />
                        <span>Action Spotlight</span>
                      </div>

                      {/* Bottom Overlay Label */}
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white text-center">
                        <span className="text-[11px] font-bold text-amber-300">
                          {sport.shortName} • ITPI UPRC
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Key Directive Overview */}
                  <div className="md:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0F3D8C] text-xs font-bold uppercase tracking-wider">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Official Brochure Overview</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                      Tournament Vision &amp; Format
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                      {sport.overview}
                    </p>

                    {/* Brochure Rule Callout */}
                    <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200 flex items-start gap-2.5 pt-3">
                      <Sparkles className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-700 leading-relaxed">
                        <strong className="text-[#0F3D8C]">Tournament Rule:</strong> One participant can participate in a maximum of one game per category (maximum 2 games apart from cricket). Female participants can play all games.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Age Composition & Squad Rules */}
              {sport.ageComposition && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-lg text-slate-900 leading-tight">
                        Squad Composition &amp; Age Eligibility
                      </h2>
                      <span className="text-xs text-slate-500 font-medium">Mandatory Chapter Quota Requirements</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sport.ageComposition.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-colors">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#0F3D8C] text-white uppercase tracking-wider mb-2 shadow-xs">
                            {item.count}
                          </span>
                          <h4 className="font-bold text-sm text-slate-900 leading-tight">
                            {item.category}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Official Playing Rules & Tournament Conditions */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-lg text-slate-900 leading-tight">
                      Official Rules &amp; Match Directives
                    </h2>
                    <span className="text-xs text-slate-500 font-medium">As Approved by Organizing Sports Committee</span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {sport.rules.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                      <span className="text-justify">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Kit, Jersey & Equipment Norms */}
              {sport.equipmentKit && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                      <Shirt className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-lg text-slate-900 leading-tight">
                        Uniform, Footwear &amp; Equipment Norms
                      </h2>
                      <span className="text-xs text-slate-500 font-medium">Mandatory Attire Standards</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {sport.equipmentKit.map((eq, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                          {eq}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Schedule Timeline for this Sport */}
              {sport.scheduleHighlights && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-lg text-slate-900 leading-tight">
                        Match Days &amp; Timings
                      </h2>
                      <span className="text-xs text-slate-500 font-medium">8th – 10th January 2027 Schedule</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {sport.scheduleHighlights.map((sc, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="px-2.5 py-1 rounded-lg bg-[#0F3D8C] text-white text-[11px] font-extrabold">
                            {sc.day}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-slate-900">
                            {sc.stage}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                          {sc.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right 4 Columns: Sticky Quick Actions & Other Tournaments */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              
              {/* Register Contingent Box */}
              <div className="bg-gradient-to-br from-[#081A3A] to-[#0F3D8C] text-white rounded-3xl p-6 shadow-xl border border-blue-900/40 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-widest">
                  Nomination Portal
                </span>
                <h3 className="text-xl font-black text-white leading-tight">
                  Nominate Your Chapter Team for {sport.shortName}
                </h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Chapter chairpersons and sports coordinators can submit squad rosters directly through the verified nomination portal.
                </p>
                <div className="pt-2">
                  <Link
                    to="/register"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#DC2626] text-white text-xs font-bold hover:bg-red-700 transition shadow-md"
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="pt-2 border-t border-white/10 text-[11px] text-blue-200 flex items-center justify-between">
                  <span>Fee: ₹2,360 / head</span>
                  <Link to="/guidelines" className="underline hover:text-white">
                    View Guidelines
                  </Link>
                </div>
              </div>

              {/* Tournament Venue Showcase Card */}
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                <div className="relative h-32 bg-slate-900 overflow-hidden">
                  <img
                    src={lucknowMonuments}
                    alt="Lucknow Host Venue"
                    className="w-full h-full object-cover object-center filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                      Host Destination
                    </span>
                    <h4 className="font-extrabold text-sm leading-tight">
                      Lucknow, Uttar Pradesh
                    </h4>
                  </div>
                </div>
                <div className="p-4 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                    <span className="text-slate-800 font-bold">{sport.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#0F3D8C] shrink-0" />
                    <span>Tournament Dates: {sport.dates}</span>
                  </div>
                </div>
              </div>

              {/* Quick Navigation to Other Tournaments with Image Thumbnails */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-extrabold text-base text-slate-900 pb-2 border-b border-slate-100 flex items-center justify-between">
                  <span>All Tournaments</span>
                  <span className="text-xs text-slate-400 font-normal">10 Disciplines</span>
                </h3>

                <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
                  {TOURNAMENTS_LIST.map((t) => {
                    const isActive = t.id === sport.id;
                    return (
                      <Link
                        key={t.id}
                        to={`/tournaments/${t.id}`}
                        className={`flex items-center gap-3 p-2 rounded-2xl text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-[#0F3D8C] text-white shadow-md'
                            : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-[#0F3D8C]'
                        }`}
                      >
                        {/* Thumbnail Image */}
                        <div className="w-9 h-9 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-slate-200/50">
                          <img
                            src={t.heroImage}
                            alt={t.name}
                            className="w-full h-full object-cover object-center"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="truncate block font-bold leading-tight">
                            {t.shortName}
                          </span>
                          <span className={`text-[10px] block truncate ${isActive ? 'text-blue-200' : 'text-slate-400'}`}>
                            {t.format.split('|')[0]}
                          </span>
                        </div>

                        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    to="/tournaments"
                    className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-[#0F3D8C] hover:text-white text-slate-700 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>View Tournaments Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Global Heritage Call To Action */}
      <HeritageCtaSection />

    </div>
  );
}
