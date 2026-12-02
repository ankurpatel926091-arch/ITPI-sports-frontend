import React from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy, Users, ChevronRight, ShieldCheck, CheckCircle2,
  Building2, Landmark, ArrowRight, Award, Compass, MapPin
} from 'lucide-react';
import leaderAnoopKumar from '../assets/images/leader_anoop_kumar.jpg';
import leaderPushpendraKumar from '../assets/images/leader_pushpendra_kumar.jpg';
import sportsCommitteeHero from '../assets/images/cricket_stadium_action.jpg';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function NationalSportsCommitteePage() {
  // 14 Verbatim State Members from Official Brochure Scan
  const stateMembers = [
    { name: 'TPr. Pradeep Kumar Kori', role: 'Member', chapter: 'Bihar Regional Chapter', code: 'BR' },
    { name: 'TPr. Rasik Sharma', role: 'Member', chapter: 'Himachal Pradesh Regional Chapter', code: 'HP' },
    { name: 'TPr. Yajan Chaudhary', role: 'Member', chapter: 'Haryana Regional Chapter', code: 'HR' },
    { name: 'TPr. Raashid Aslam Moghal', role: 'Member', chapter: 'Jammu and Kashmir Regional Chapter', code: 'JK' },
    { name: 'TPr. Avishek Kumar Singh', role: 'Member', chapter: 'Jharkhand Regional Chapter', code: 'JH' },
    { name: 'TPr. Prakash R', role: 'Member', chapter: 'Karnataka Regional Chapter', code: 'KA' },
    { name: 'TPr. Jai Singh', role: 'Member', chapter: 'Madhya Pradesh Regional Chapter', code: 'MP' },
    { name: 'TPr. Subhadeep Bhattacharjee', role: 'Member', chapter: 'North East Regional Chapter', code: 'NE' },
    { name: 'TPr. Subash Chandra Sharma', role: 'Member', chapter: 'Rajasthan Regional Chapter', code: 'RJ' },
    { name: 'TPr. Sudarsana Murthy', role: 'Member', chapter: 'Tamil Nadu Regional Chapter', code: 'TN' },
    { name: 'TPr. B. Jeevan Babu', role: 'Member', chapter: 'Telangana Regional Chapter', code: 'TS' },
    { name: 'TPr. Preeti Saini', role: 'Member', chapter: 'Uttarakhand Regional Chapter', code: 'UK' },
    { name: 'TPr. Sayan Acharjee', role: 'Member', chapter: 'West Bengal Regional Chapter', code: 'WB' },
    { name: 'TPr. Sanjay A. Halornekar', role: 'Member', chapter: 'Goa Regional Chapter', code: 'GA' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={sportsCommitteeHero}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/90 via-[#081A3A]/75 to-[#081A3A]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/50 via-transparent to-[#081A3A]/15" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm flex-wrap">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-blue-200">Team ITPI</span>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold">National Sports Committee</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-md">
              <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>National Sports Governing Board</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              ITPI National Sports Committee
            </h1>
            
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              The apex committee orchestrating the Second National Sports Meet 2027, uniting 16 regional chapters through athletic excellence, sportsmanship, and inter-chapter camaraderie.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================
          BROCHURE DOCUMENT CARD (Verbatim Match to Official Scan)
      ======================================================== */}
      <div className="py-7 sm:py-10">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-8">
          
          {/* Official Document Wrapper Card */}
          <div className="bg-[#FCFBF7] rounded-xl p-6 sm:p-12 border-2 border-slate-300/80 shadow-2xl relative overflow-hidden space-y-10">
            
            {/* Top Red Pill Header (Verbatim from Brochure) */}
            <div className="text-center">
              <div className="inline-block bg-[#A00B18] text-white px-8 sm:px-12 py-3 rounded-lg font-black uppercase tracking-wider text-base sm:text-xl shadow-md border border-red-700">
                ITPI National Sports Committee
              </div>
            </div>

            {/* Top 4 Executives Grid (2x2 with Divider) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative pt-2">
              
              {/* Vertical Center Divider on Desktop */}
              <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-slate-300"></div>

              {/* Top Left: CHAIRMAN */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#A00B18] via-amber-400 to-[#0F3D8C] shadow-lg mb-1">
                  <img
                    src={leaderAnoopKumar}
                    alt="TPr. Anoop Kumar Shrivastava"
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                </div>
                <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                  CHAIRMAN
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                    TPr. Anoop Kumar Shrivastava
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                    UP Regional Chapter
                  </p>
                </div>
              </div>

              {/* Top Right: CO-CHAIRMAN */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#08295E] to-blue-500 shadow-lg flex items-center justify-center bg-white mb-1">
                  <div className="w-full h-full rounded-full bg-slate-100 flex flex-col items-center justify-center text-slate-700">
                    <span className="text-2xl font-black text-[#08295E]">RK</span>
                  </div>
                </div>
                <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                  CO-CHAIRMAN
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                    Dr. Raj Kumar Udayan
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                    UP Regional Chapter
                  </p>
                </div>
              </div>

              {/* Bottom Left: CO-CHAIRMAN */}
              <div className="flex flex-col items-center text-center space-y-3 pt-4 md:pt-6 border-t md:border-t-0 border-slate-200">
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#08295E] to-blue-500 shadow-lg flex items-center justify-center bg-white mb-1">
                  <div className="w-full h-full rounded-full bg-slate-100 flex flex-col items-center justify-center text-slate-700">
                    <span className="text-2xl font-black text-[#08295E]">RK</span>
                  </div>
                </div>
                <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                  CO-CHAIRMAN
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                    TPr. Rahul Kumar
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                    Punjab Regional Chapter
                  </p>
                </div>
              </div>

              {/* Bottom Right: SECRETARY */}
              <div className="flex flex-col items-center text-center space-y-3 pt-4 md:pt-6 border-t md:border-t-0 border-slate-200">
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#A00B18] via-amber-400 to-[#0F3D8C] shadow-lg mb-1">
                  <img
                    src={leaderPushpendraKumar}
                    alt="TPr. Pushpendra Kumar"
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                </div>
                <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                  SECRETARY
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                    TPr. Pushpendra Kumar
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                    UP Regional Chapter
                  </p>
                </div>
              </div>

            </div>

            {/* Horizontal Line before State Members */}
            <div className="w-full h-[1.5px] bg-slate-300 my-6"></div>

            {/* 14 State Members List (Matching Official Red Curved Tick Mark Style) */}
            <div className="space-y-4 px-2 sm:px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
                {stateMembers.map((member, idx) => (
                  <div key={idx} className="flex items-start gap-3 py-1 group">
                    {/* Official Brochure style red-curved tick mark icon */}
                    <div className="w-4 h-4 mt-0.5 shrink-0 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                        <path
                          d="M4 12L9 17L20 6"
                          stroke="#A00B18"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    {/* Member details */}
                    <div className="text-sm sm:text-[15px] leading-snug">
                      <span className="font-bold text-slate-900 group-hover:text-[#A00B18] transition-colors">
                        {member.name}
                      </span>{' '}
                      <span className="font-semibold text-slate-700">({member.role})</span>{' '}
                      <span className="text-slate-400">|</span>{' '}
                      <span className="font-medium text-slate-800">
                        {member.chapter}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Seal Badge */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">Official Resolution — ITPI National Sports Committee 2026–2027</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-[#0F3D8C]">
                <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>Host: Lucknow, Uttar Pradesh</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================
          QUICK NAVIGATION TO COMPANION PAGES
      ======================================================== */}
      <section className="pb-16 max-w-[1000px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/team-itpi/national-office-bearers"
            className="flex items-center justify-between p-5 bg-white rounded-lg border border-slate-200 hover:border-[#0F3D8C] hover:shadow-lg transition-all group"
          >
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Apex Governance</div>
              <div className="text-base font-black text-slate-900 group-hover:text-[#0F3D8C] transition-colors">
                ITPI National Office Bearers &rarr;
              </div>
            </div>
            <Landmark className="w-6 h-6 text-[#0F3D8C] group-hover:scale-110 transition-transform" />
          </Link>

          <Link
            to="/team-itpi/organising-committee-uprc"
            className="flex items-center justify-between p-5 bg-white rounded-lg border border-slate-200 hover:border-[#DC2626] hover:shadow-lg transition-all group"
          >
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Host State Chapter</div>
              <div className="text-base font-black text-slate-900 group-hover:text-[#DC2626] transition-colors">
                Organising Committee UP Regional Chapter &rarr;
              </div>
            </div>
            <Building2 className="w-6 h-6 text-[#DC2626] group-hover:scale-110 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Heritage CTA Bar */}
      <HeritageCtaSection />

    </div>
  );
}
