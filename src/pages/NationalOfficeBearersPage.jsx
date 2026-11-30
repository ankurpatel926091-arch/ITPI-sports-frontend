import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award, Users, ChevronRight, ShieldCheck, CheckCircle2,
  Building2, Landmark, Trophy, ArrowRight, Sparkles
} from 'lucide-react';
import leaderNkPatel from '../assets/images/leader_nk_patel.jpg';
import leaderPradeepKapoor from '../assets/images/leader_pradeep_kapoor.jpg';
import leaderDevenderReddy from '../assets/images/leader_devender_reddy.jpg';
import leaderVpKulshrestha from '../assets/images/leader_vp_kulshrestha.jpg';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function NationalOfficeBearersPage() {
  // Verbatim 27 Council Members from Official Brochure Scan (3 Columns)
  const column1Members = [
    'TPr. Jitendra L. Bhople',
    'Dr. R. K. Udayan',
    'Prof. Dr. Ashwani Luthra',
    'TPr. S. B. Honnur',
    'TPr. Rajesh PN.',
    'Prof. Dr. Sejal Patel',
    'Prof. Dr. Indrani Dhar',
    'TPr. Kiran Raut',
    'TPr. Vertika Dagor'
  ];

  const column2Members = [
    'TPr. Anoop Kumar Srivastava',
    'TPr. N. Ravi Kumar',
    'Dr. Shubhasish Banerjee',
    'Prof. Dr. Ramesh Srikonda',
    'Prof. Dr. P.S.N Rao',
    'TPr. Prem Prakash Singh',
    'TPr. Akash Dhirendra Jha',
    'Prof. Dr. Ajay Kumar',
    'TPr. Nepram Gitkumar Singh'
  ];

  const column3Members = [
    'TPr. Satish Kumar Shrimali',
    'TPr. Pankaj Bawa',
    'Prof. U. C. Gadkari',
    'TPr. Jitendra Sarma Kakoty',
    'Prof. Dr. N. Sridharan',
    'TPr. Jagdeep Kumar Kapoor',
    'TPr. Gajanand Ram',
    'TPr. Shyanil Patel',
    'TPr. Alka Arya'
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white py-14 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-blue-200/90 mb-4 drop-shadow-sm flex-wrap">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-blue-200">Team ITPI</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-bold">National Office Bearer</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DC2626] text-white text-xs font-black uppercase tracking-widest shadow-md">
              <Landmark className="w-3.5 h-3.5" />
              <span>Apex National Leadership</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              ITPI National Office Bearers
            </h1>
            
            <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              The national governance council of the Institute of Town Planners, India guiding statutory urban policies, academic rigor, and nationwide professional fraternity.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================
          MAIN OFFICE BEARERS SHOWCASE (Strictly from Brochure Scan)
      ======================================================== */}
      <div className="py-12 sm:py-16">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-8">
          
          {/* Official Document Wrapper Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-slate-200 shadow-xl space-y-10">
            
            {/* Top Official Banner Header */}
            <div className="text-center">
              <div className="inline-block bg-[#0F3D8C] text-white px-8 py-3 rounded-2xl font-black uppercase tracking-wider text-base sm:text-lg shadow-md border-b-4 border-amber-400">
                ITPI National Office Bearer
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
                Institute of Town Planners, India • National Council Governance
              </p>
            </div>

            {/* 1. PATRON (Centered at Top) */}
            <div className="flex flex-col items-center">
              <div className="relative group text-center flex flex-col items-center">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] to-[#0F3D8C] shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={leaderNkPatel}
                    alt="TPr. N K Patel - Patron"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                
                <div className="mt-3 inline-block bg-[#081A3A] text-amber-300 text-[11px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-sm">
                  PATRON
                </div>
                
                <h3 className="font-sans font-black text-lg sm:text-xl text-slate-900 mt-1">
                  TPr. N K Patel
                </h3>
              </div>
            </div>

            {/* 2. THREE EXECUTIVE LEADERS (President, Vice President, Secretary General) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-slate-100">
              
              {/* President */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] to-[#0F3D8C] shadow-md group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={leaderPradeepKapoor}
                    alt="TPr. Pradeep Kapoor - President"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="mt-3 inline-block bg-[#0F3D8C] text-white text-[10px] font-black px-3.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                  President
                </div>
                <h4 className="font-sans font-black text-base text-slate-900 mt-1">
                  TPr. Pradeep Kapoor
                </h4>
              </div>

              {/* Vice President */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] to-[#0F3D8C] shadow-md group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={leaderDevenderReddy}
                    alt="TPr. S. Devender Reddy - Vice President"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="mt-3 inline-block bg-[#0F3D8C] text-white text-[10px] font-black px-3.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                  Vice President
                </div>
                <h4 className="font-sans font-black text-base text-slate-900 mt-1">
                  TPr. S. Devender Reddy
                </h4>
              </div>

              {/* Secretary General */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] to-[#0F3D8C] shadow-md group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={leaderVpKulshrestha}
                    alt="TPr. V. P. Kulshrestha - Secretary General"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="mt-3 inline-block bg-[#0F3D8C] text-white text-[10px] font-black px-3.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                  Secretary General
                </div>
                <h4 className="font-sans font-black text-base text-slate-900 mt-1">
                  TPr. V. P. Kulshrestha
                </h4>
              </div>

            </div>

            {/* 3. NATIONAL COUNCIL MEMBERS (3-Column Grid Matching Scan) */}
            <div className="pt-6 border-t-2 border-slate-200 space-y-6">
              
              {/* Blue Ribbon Header for Members */}
              <div className="flex justify-center">
                <div className="inline-block bg-[#0F3D8C] text-white px-8 py-2 rounded-xl font-black uppercase tracking-widest text-sm shadow-md">
                  MEMBERS
                </div>
              </div>

              {/* 3 Columns of Members */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-2">
                
                {/* Column 1 */}
                <div className="space-y-3 bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  {column1Members.map((name, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-800 py-1.5 border-b border-slate-200/60 last:border-0 hover:text-[#0F3D8C] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>

                {/* Column 2 */}
                <div className="space-y-3 bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  {column2Members.map((name, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-800 py-1.5 border-b border-slate-200/60 last:border-0 hover:text-[#0F3D8C] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>

                {/* Column 3 */}
                <div className="space-y-3 bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  {column3Members.map((name, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-800 py-1.5 border-b border-slate-200/60 last:border-0 hover:text-[#0F3D8C] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>

              </div>

            </div>

            {/* Quick Switcher Buttons to Other Committees */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500 font-semibold">
                Explore Tournament Leadership Committees:
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/team-itpi/national-sports-committee"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-[#0F3D8C] hover:text-white text-slate-700 text-xs font-bold transition-all shadow-xs"
                >
                  <Trophy className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>National Sports Committee</span>
                </Link>
                <Link
                  to="/team-itpi/organising-committee-uprc"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-[#0F3D8C] hover:text-white text-slate-700 text-xs font-bold transition-all shadow-xs"
                >
                  <Building2 className="w-3.5 h-3.5 text-[#0F3D8C]" />
                  <span>UP Host Organising Committee</span>
                </Link>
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
