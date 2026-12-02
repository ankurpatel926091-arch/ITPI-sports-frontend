// Authentic data extracted from the official 36-page brochure of 2nd ITPI National Sports Meet 2027

export const EVENT_DETAILS = {
  title: 'Second ITPI National Sports Meet',
  edition: '2nd Edition',
  year: '2027',
  dates: '8th – 10th January, 2027',
  host: 'Institute of Town Planners, India – Uttar Pradesh Regional Chapter',
  city: 'Lucknow, Uttar Pradesh',
  contingentsCount: '16 State Contingents',
  motto: 'PLAY | CONNECT | PLAN A BETTER TOMORROW',
  theme: 'Same Spirit, Different Fields',
  mascot: {
    name: 'Planveer',
    title: 'The Urban Planner Athlete',
    concept: 'Tradition in Our Roots, Progress in Our Plans',
    symbolism: 'India’s National Bird representing pride, agility, foresight, and harmony with nature — embodying the strategic thinking of urban planners.',
  },
  fees: {
    registrationPerPerson: '₹2,360',
    registrationBreakdown: '₹2,000 + 18% GST',
    hotelAccommodation: '₹2,500',
    hotelTerms: 'Per person / day on twin sharing basis',
    mealsHospitality: 'Provided by organizer from 8th to 11th Jan 2027',
  },
  bankDetails: {
    accountName: 'UP REGIONAL CHAPTER TOWN PLANNERS OF INDIA LKO',
    accountNo: '08700100002579',
    bank: 'Bank of Baroda',
    branch: 'Narhi Park R Branch, Lucknow-226001',
    ifsc: 'BARB0NARHIX',
    gstUan: '09AAACI1624B1Z6',
    emailForReceipts: 'itpisports27@gmail.com',
  }
};

export const LEADERSHIP_MESSAGES = [
  {
    role: 'Chairman, ITPI UP Regional Chapter',
    name: 'TPr. Anoop Kumar Srivastava',
    designation: 'Chairman',
    quote: 'Sports bring physical activity, renewed energy and balance into our lives. They strengthen qualities that serve us equally well in planning: teamwork, discipline, strategic thinking, and adaptability.',
    fullMessage: `On behalf of the Institute of Town Planners, India, Uttar Pradesh Regional Chapter, I warmly welcome you to Lucknow for the Second ITPI National Sports Meet, from 8–10 January 2027. It is a pleasure to bring our planning fraternity together in a celebration of sportsmanship, friendship and shared purpose.
    
    Lucknow welcomes you with its gracious hospitality. For us as planners, Lucknow also offers an opportunity to reflect on how a growing city can embrace change while preserving its heritage. Every match reminds us that individual effort gains meaning through collective spirit, and that fair play matters as much as the final score.`,
    badge: 'Welcome Note',
  },
  {
    role: 'Secretary, Sports Committee',
    name: 'TPr. Pushpendra Kumar',
    designation: 'Secretary Sports Committee',
    quote: 'Making sports a regular part of our lives helps us maintain fitness, manage stress, and return to our work with renewed energy. Let us play with passion, compete with integrity and celebrate together.',
    fullMessage: `It gives me immense pleasure to welcome you to the Second ITPI National Sports Meet 2027 in Lucknow. This meet celebrates sporting talent, enthusiasm, and fellowship within our planning fraternity.
    
    As planners, we understand the importance of teamwork, thoughtful decisions, and perseverance. The sporting arena puts these same qualities into practice. I encourage all teams to compete wholeheartedly, uphold the rules, and respect fellow players, referees, and volunteers.`,
    badge: 'Secretariat Note',
  }
];

export const SPORTS_LIST = [
  {
    id: 'cricket',
    name: 'Cricket',
    category: 'Formal Sports',
    format: 'Men: 15-Over White Leather Ball | Women: 6-Over Tennis Ball',
    squad: '15 Members (11 Playing + 4 Subs)',
    ageCategories: 'Men: 1 Above 50 yrs (Mandatory) + 4 Aged 40–50 yrs + 6 Below 40 yrs',
    highlight: 'ICC T20 Rules with Super-Over in tie',
    badge: 'Flagship Event',
    days: '8th – 10th Jan 2027',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    category: 'Formal Sports',
    format: 'Singles, Doubles & Mixed Doubles (Men & Women)',
    squad: 'Max 8 Players per Chapter Team',
    ageCategories: 'Men 50+, Men 40+, Men Below 50, Women (Age No Bar)',
    highlight: 'BWF standard rules, wooden courts, gum sole shoes mandatory',
    badge: 'Indoor Arena',
    days: '8th – 10th Jan 2027',
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis',
    category: 'Formal Sports',
    format: 'Singles, Doubles & Mixed Doubles',
    squad: 'Max 8 Players per Chapter Team',
    ageCategories: 'Men 50+, Men Below 50, Women (Age No Bar)',
    highlight: 'Best of 5 games, 11 points format, non-marking shoes',
    badge: 'Fast-Paced',
    days: '9th – 10th Jan 2027',
  },
  {
    id: 'chess',
    name: 'Chess',
    category: 'Formal Sports',
    format: '6-Round Swiss League (Rapid Chess)',
    squad: 'Max 2 Players per State Chapter',
    ageCategories: 'Open Individual Category',
    highlight: '15 Mins + 5 Secs increment per move, FIDE Rapid rules',
    badge: 'Mind Sport',
    days: '8th – 10th Jan 2027',
  },
  {
    id: 'carrom',
    name: 'Carrom',
    category: 'Formal Sports',
    format: 'Doubles (Single-Elimination Knockout)',
    squad: 'Max 2 Players per State Chapter',
    ageCategories: 'Open Category',
    highlight: 'Best of 3 games, 25 points limit, Queen carries 3 points',
    badge: 'Precision',
    days: '8th – 10th Jan 2027',
  },
  {
    id: 'golf',
    name: 'Golf',
    category: 'Informal Events',
    format: '18-Hole Stroke Play / Stableford (R&A & USGA Rules)',
    squad: '2 Male, 2 Female & 50+ Category per Chapter',
    ageCategories: 'Men, Women & 50+ Veterans',
    highlight: 'Lucknow Golf Course, max 14 clubs, collared attire required',
    badge: 'Prestige',
    days: '9th – 10th Jan 2027',
  },
  {
    id: 'tug-of-war',
    name: 'Tug of War',
    category: 'Informal Events',
    format: 'Inter-State Chapter Power Contest',
    squad: '8 Members per State Chapter',
    ageCategories: 'Open Delegation Team',
    highlight: 'Best of 3 pulls, high camaraderie, filler event',
    badge: 'High Energy',
    days: '9th Jan 2027 (4:00 – 5:00 PM)',
  },
  {
    id: 'sudoku',
    name: 'Sudoku & Logic',
    category: 'Informal Events',
    format: 'Speed Logic Puzzle Grid Championship',
    squad: 'Open to All Delegates & Families',
    ageCategories: 'Open',
    highlight: 'Accuracy & speed challenge for analytical minds',
    badge: 'Brain Teaser',
    days: '9th Jan 2027 (4:00 – 5:00 PM)',
  },
  {
    id: 'marathon',
    name: 'Heritage Marathon / Walk',
    category: 'Informal Events',
    format: '5K Run & Morning Walk with Torch Relay',
    squad: 'Open to All Participants',
    ageCategories: 'All Age Groups',
    highlight: 'Scenic route along Gomti Riverfront & Lucknow Monuments',
    badge: 'Community Pride',
    days: '8th Jan 2027 (10:30 – 11:30 AM)',
  }
];

export const THREE_DAY_PROGRAM = [
  {
    day: 'Day 1',
    date: 'Friday, 8 January 2027',
    tagline: 'Welcome, Inauguration & Opening Competitions',
    schedule: [
      { time: '6:30 – 8:00 AM', title: 'Registration & Kit Distribution', desc: 'Registration, reporting of contingents and distribution of participant kits' },
      { time: '8:00 – 9:00 AM', title: 'Breakfast', desc: 'Morning breakfast as per official itinerary' },
      { time: '9:00 – 10:00 AM', title: 'Opening Ceremony', desc: 'Welcome address, introduction of contingents, sports oath & declaration open' },
      { time: '10:00 – 10:20 AM', title: 'Mashal Run (Torch Relay)', desc: 'Ceremonial lighting of the sports flame' },
      { time: '10:30 – 11:30 AM', title: 'Marathon', desc: 'Followed by refreshments' },
      { time: '11:30 AM – 1:00 PM', title: 'Opening Rounds', desc: 'Cricket, Chess, Carrom and Badminton' },
      { time: '1:00 – 2:00 PM', title: 'Lunch', desc: 'Official fellowship lunch' },
      { time: '2:00 – 6:00 PM', title: 'League & Preliminary Rounds', desc: 'Cricket, Chess, Carrom and Badminton' },
      { time: '6:00 – 7:00 PM', title: 'Tea & Day Briefing', desc: 'Tea, fellowship and briefing for the following day' },
      { time: '7:30 – 9:00 PM', title: 'Dinner', desc: 'Evening dinner for state contingents' }
    ]
  },
  {
    day: 'Day 2',
    date: 'Saturday, 9 January 2027',
    tagline: 'Competitions & Fellowship',
    schedule: [
      { time: '6:30 – 7:30 AM', title: 'Breakfast & Golf Reporting', desc: 'Breakfast; early reporting for Golf participants' },
      { time: '7:30 AM onwards', title: 'Golf Tournament', desc: 'Opening round at the designated golf course' },
      { time: '8:00 AM – 1:00 PM', title: 'League Continuation & TT Start', desc: 'Cricket, Chess, Carrom and Badminton continue; Table Tennis competitions commence' },
      { time: '1:00 – 2:00 PM', title: 'Lunch', desc: 'Official fellowship lunch' },
      { time: '2:00 – 6:00 PM', title: 'Qualifying & Preliminary Rounds', desc: 'Continued league, preliminary and qualifying rounds across scheduled sports' },
      { time: '4:00 – 5:00 PM', title: 'Tug of War & Sudoku', desc: 'Informal activities for participants available between fixtures' },
      { time: '6:00 – 7:00 PM', title: 'Tea & Day 3 Fixtures', desc: 'Tea and announcement of qualifying results and Day 3 fixtures' },
      { time: '7:30 – 9:00 PM', title: 'Dinner & Interaction', desc: 'Dinner and informal interaction among state contingents' }
    ]
  },
  {
    day: 'Day 3',
    date: 'Sunday, 10 January 2027',
    tagline: 'Championships, Professional Meet & Celebrations',
    schedule: [
      { time: '6:30 – 7:30 AM', title: 'Breakfast', desc: 'Morning breakfast as per official itinerary' },
      { time: '7:30 AM – 12:30 PM', title: 'Semi-Finals & Golf Finals', desc: 'Semifinals of Cricket, Badminton, Table Tennis and Carrom; concluding rounds of Chess and championship round of Golf' },
      { time: '12:30 – 1:30 PM', title: 'Lunch', desc: 'Official fellowship lunch' },
      { time: '1:30 – 5:00 PM', title: 'Championship Finals', desc: 'Finals of Cricket, Badminton, Table Tennis and Carrom; completion of remaining fixtures' },
      { time: '5:00 – 5:30 PM', title: 'Tea & Refreshments', desc: 'Evening tea and refreshments' },
      { time: '5:30 – 6:30 PM', title: 'Professional Meet of Planners', desc: 'Interaction across regional chapters on sports, wellness and active public spaces' },
      { time: '6:30 – 8:00 PM', title: 'Closing Ceremony & Prize Distribution', desc: 'Presentation of medals, trophies and championship awards; vote of thanks' },
      { time: '8:00 PM onwards', title: 'Gala Dinner & Fellowship Evening', desc: 'Grand celebratory dinner and fellowship evening' }
    ]
  }
];

export const LUCKNOW_HIGHLIGHTS = [
  {
    title: 'Heritage & Architecture',
    tagline: 'Nawabi Splendour',
    desc: 'Bara Imambara, Chhota Imambara, Rumi Darwaza, and British Residency showcasing architectural craftsmanship.',
    icon: 'Landmark'
  },
  {
    title: 'Kathak & Classical Music',
    tagline: 'Living Culture',
    desc: 'The historic Lucknow Gharana of Kathak, soulful sarangi melodies, and refined cultural evenings.',
    icon: 'Music'
  },
  {
    title: 'Royal Awadhi Flavours',
    tagline: 'Culinary Heritage',
    desc: 'Authentic Galawati Kebabs, fragrant Dum Biryani, Sheermal, and traditional tea in Hazratganj.',
    icon: 'Utensils'
  },
  {
    title: 'Chikankari Artistry',
    tagline: 'Timeless Craft',
    desc: 'Centuries-old delicate shadow-work embroidery representing the patience and dedication of Lucknow artisans.',
    icon: 'Palette'
  }
];

export const NATIONAL_OFFICE_BEARERS = [
  { role: 'Patron', name: 'TPr. N K Patel' },
  { role: 'President', name: 'TPr. Pradeep Kapoor' },
  { role: 'Vice President', name: 'TPr. S. Devender Reddy' },
  { role: 'Secretary General', name: 'TPr. V. P. Kulshrestha' }
];

export const SPORTS_COMMITTEE = {
  leadership: [
    { role: 'Chairman', name: 'TPr. Anoop Kumar Shrivastava', chapter: 'UP Regional Chapter' },
    { role: 'Co-Chairman', name: 'Dr. Raj Kumar Udayan', chapter: 'UP Regional Chapter' },
    { role: 'Co-Chairman', name: 'TPr. Rahul Kumar', chapter: 'Punjab Regional Chapter' },
    { role: 'Secretary', name: 'TPr. Pushpendra Kumar', chapter: 'UP Regional Chapter' }
  ],
  stateMembers: [
    { state: 'Bihar', name: 'TPr. Pradeep Kumar Kori' },
    { state: 'Himachal Pradesh', name: 'TPr. Rasik Sharma' },
    { state: 'Haryana', name: 'TPr. Yajan Chaudhary' },
    { state: 'Jammu & Kashmir', name: 'TPr. Raashid Aslam Moghal' },
    { state: 'Jharkhand', name: 'TPr. Avishek Kumar Singh' },
    { state: 'Karnataka', name: 'TPr. Prakash R' },
    { state: 'Madhya Pradesh', name: 'TPr. Jai Singh' },
    { state: 'North East', name: 'TPr. Subhadeep Bhattacharjee' },
    { state: 'Rajasthan', name: 'TPr. Subash Chandra Sharma' },
    { state: 'Tamil Nadu', name: 'TPr. Sudarsana Murthy' },
    { state: 'Telangana', name: 'TPr. B. Jeevan Babu' },
    { state: 'Uttarakhand', name: 'TPr. Preeti Saini' },
    { state: 'West Bengal', name: 'TPr. Sayan Acharjee' },
    { state: 'Goa', name: 'TPr. Sanjay A. Halornekar' }
  ]
};

export const CONTINGENTS_LIST = [
  { id: 'UP', name: 'Uttar Pradesh Regional Chapter (Host)', code: 'ITPI-UP', representative: 'TPr. Anoop Kumar Shrivastava / TPr. Pushpendra Kumar', role: 'Host Chapter Leadership', isHost: true },
  { id: 'PB', name: 'Punjab & Chandigarh Chapter', code: 'ITPI-PB', representative: 'TPr. Rahul Kumar', role: 'Co-Chairman, Sports Committee' },
  { id: 'BR', name: 'Bihar Regional Chapter', code: 'ITPI-BR', representative: 'TPr. Pradeep Kumar Kori', role: 'Sports Committee Member' },
  { id: 'JH', name: 'Jharkhand Regional Chapter', code: 'ITPI-JH', representative: 'TPr. Avishek Kumar Singh', role: 'Sports Committee Member' },
  { id: 'KA', name: 'Karnataka Regional Chapter', code: 'ITPI-KA', representative: 'TPr. Prakash R', role: 'Sports Committee Member' },
  { id: 'MP', name: 'Madhya Pradesh Chapter', code: 'ITPI-MP', representative: 'TPr. Jai Singh', role: 'Sports Committee Member' },
  { id: 'RJ', name: 'Rajasthan Regional Chapter', code: 'ITPI-RJ', representative: 'TPr. Subash Chandra Sharma', role: 'Sports Committee Member' },
  { id: 'TN', name: 'Tamil Nadu Regional Chapter', code: 'ITPI-TN', representative: 'TPr. Sudarsana Murthy', role: 'Sports Committee Member' },
  { id: 'TS', name: 'Telangana Regional Chapter', code: 'ITPI-TS', representative: 'TPr. B. Jeevan Babu', role: 'Sports Committee Member' },
  { id: 'UK', name: 'Uttarakhand Regional Chapter', code: 'ITPI-UK', representative: 'TPr. Preeti Saini', role: 'Sports Committee Member' },
  { id: 'WB', name: 'West Bengal Regional Chapter', code: 'ITPI-WB', representative: 'TPr. Sayan Acharjee', role: 'Sports Committee Member' },
  { id: 'GA', name: 'Goa Regional Chapter', code: 'ITPI-GA', representative: 'TPr. Sanjay A. Halornekar', role: 'Sports Committee Member' },
  { id: 'HP', name: 'Himachal Pradesh Chapter', code: 'ITPI-HP', representative: 'TPr. Rasik Sharma', role: 'Sports Committee Member' },
  { id: 'HR', name: 'Haryana Chapter', code: 'ITPI-HR', representative: 'TPr. Yajan Chaudhary', role: 'Sports Committee Member' },
  { id: 'JK', name: 'Jammu & Kashmir Chapter', code: 'ITPI-JK', representative: 'TPr. Raashid Aslam Moghal', role: 'Sports Committee Member' },
  { id: 'NE', name: 'North East Regional Chapter', code: 'ITPI-NE', representative: 'TPr. Subhadeep Bhattacharjee', role: 'Sports Committee Member' },
  { id: 'DL', name: 'Delhi Regional Chapter', code: 'ITPI-DL', representative: 'State Chapter Coordination', role: 'Invited State Delegation' },
  { id: 'MH', name: 'Maharashtra Regional Chapter', code: 'ITPI-MH', representative: 'State Chapter Coordination', role: 'Invited State Delegation' },
  { id: 'GJ', name: 'Gujarat Regional Chapter', code: 'ITPI-GJ', representative: 'State Chapter Coordination', role: 'Invited State Delegation' },
  { id: 'KL', name: 'Kerala Regional Chapter', code: 'ITPI-KL', representative: 'State Chapter Coordination', role: 'Invited State Delegation' },
  { id: 'OD', name: 'Odisha Regional Chapter', code: 'ITPI-OD', representative: 'State Chapter Coordination', role: 'Invited State Delegation' },
  { id: 'AP', name: 'Andhra Pradesh Regional Chapter', code: 'ITPI-AP', representative: 'State Chapter Coordination', role: 'Invited State Delegation' },
  { id: 'OTHER', name: 'Other', code: 'ITPI', representative: 'Other Regional Chapter', role: 'Invited Delegation' }
];
