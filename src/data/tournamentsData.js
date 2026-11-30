// Comprehensive authentic data extracted from the official 36-page brochure of 2nd ITPI National Sports Meet 2027

import sportCricket from '../assets/images/sport_cricket.webp';
import galleryCricketAction from '../assets/images/gallery_cricket_action.jpg';
import sportBadminton from '../assets/images/sport_badminton.webp';
import sportTableTennis from '../assets/images/sport_table_tennis.webp';
import sportChess from '../assets/images/sport_chess.webp';
import sportCarrom from '../assets/images/sport_carrom.webp';
import sportGolf from '../assets/images/sport_golf.webp';
import sportTugOfWar from '../assets/images/sport_tug_of_war.webp';
import sportSudoku from '../assets/images/sport_sudoku.webp';
import sportMarathon from '../assets/images/sport_marathon.webp';

export const TOURNAMENTS_DATA = {
  'cricket-men': {
    id: 'cricket-men',
    name: 'Cricket Championship (Men)',
    shortName: 'Cricket Men',
    category: 'Category 1: Cricket',
    badge: 'Flagship Leather Ball',
    badgeColor: 'bg-red-600',
    heroImage: galleryCricketAction,
    ballType: 'Standard White Leather Ball',
    format: '15-Over White Leather Ball (Final: 20 Overs)',
    squadSize: '15 Members (11 Playing XI + 4 Reserves)',
    dates: '8th – 10th January 2027',
    venue: 'Main Stadium & Cricket Grounds, Lucknow',
    governingRules: 'ICC T20 Playing Conditions with ITPI Special Directives',
    matchDuration: 'League & Semi-Finals: 15 Overs per side | Grand Final: 20 Overs per side',
    bowlingQuota: 'Max 3 overs per bowler in 15-over matches; Max 4 overs in Final',
    tagline: 'The premier leather-ball cricket tournament uniting urban planners across 16 State Chapters.',
    overview: 'The Men\'s Cricket Championship is the marquee centerpiece of the 2nd ITPI National Sports Meet. Conducted with white leather balls under floodlights and strict ICC T20 regulations, the championship mandates balanced inter-generational teams ensuring veteran planners and youth compete side-by-side.',
    ageComposition: [
      {
        category: 'Above 50 Years (Mandatory)',
        count: '1 Player',
        detail: 'Must be present in the Playing XI and must field for at least 6 overs. Any substitute or replacement player must also be 40+ years of age.'
      },
      {
        category: '40 to 50 Years (Mandatory)',
        count: '4 Players',
        detail: 'Core senior planner group ensuring experienced leadership on the pitch.'
      },
      {
        category: 'Below 40 Years',
        count: '6 Players',
        detail: 'Open young planners category providing athletic pace and dynamic fielding.'
      }
    ],
    rules: [
      'Matches will be played with white leather balls on turf pitches in accordance with ICC T20 rules.',
      'League matches and Semi-Finals will be 15 overs per side; Grand Final will be 20 overs per side.',
      'A bowler can bowl a maximum of 3 overs in 15-over matches and 4 overs in 20-over matches.',
      'The mandatory player above 50 years must field for a minimum of 6 overs in every match.',
      'Any substitute for the 50+ player must be a registered player above 40 years of age.',
      'In case of a tie in any match, the winner will be determined by a Super-Over as per ICC rules.',
      'Group standings will be decided by: Points (Win = 2, Tie/NR = 1, Loss = 0), followed by Net Run Rate (NRR) and Head-to-Head record.',
      'Umpires\' decisions on the field are final and legally binding on all players and contingent managers.',
      'Teams must report to the ground at least 30 minutes before the scheduled toss time.'
    ],
    equipmentKit: [
      'Each Chapter team shall have a unique name and colored sports jerseys depicting their state culture and carrying the official ITPI Logo.',
      'Teams must carry their complete Cricket Kit (bats, batting pads, wicketkeeping gear, gloves, and helmets).',
      'White cricket clothing is strictly prohibited as matches are played with white leather balls.',
      'Standard cricket spike shoes (rubber or metal as permitted by turf pitch authority) are required.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 6:00 PM', stage: 'Opening League Matches (Group Stages)' },
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 6:00 PM', stage: 'League Stage Clashes & Quarter-Finals' },
      { day: 'Day 3 (10 Jan)', time: '8:00 AM – 12:30 PM', stage: 'Semi-Final 1 & Semi-Final 2' },
      { day: 'Day 3 (10 Jan)', time: '1:30 PM – 5:00 PM', stage: 'Grand Final & Trophy Presentation' }
    ]
  },

  'cricket-women': {
    id: 'cricket-women',
    name: 'Cricket Championship (Women)',
    shortName: 'Cricket Women',
    category: 'Category 1: Cricket',
    badge: 'Fast-Paced Tennis Ball',
    badgeColor: 'bg-rose-600',
    heroImage: sportCricket,
    ballType: 'Heavy Tournament Tennis Ball',
    format: '6-Over High-Speed Tennis Ball Format',
    squadSize: '8 to 11 Players per Team',
    dates: '8th – 10th January 2027',
    venue: 'Main Stadium / Cricket Grounds, Lucknow',
    governingRules: 'ITPI Special Short-Format Tournament Rules',
    matchDuration: '6 Overs per side; High-energy dynamic cricket',
    bowlingQuota: 'Max 2 overs per bowler',
    tagline: 'Thrilling 6-over tennis ball cricket celebrating women planners and athletic spirit.',
    overview: 'As per the official Championship Directives, female participants have the special privilege of participating across all games. The Women\'s Cricket Championship is organized in an exhilarating 6-over tennis ball format to maximize action, camaraderie, and spirited competition.',
    ageComposition: [
      {
        category: 'All Age Groups (Open)',
        count: '8–11 Players',
        detail: 'Open to all registered female urban and regional planners representing their State Chapters. Age is no bar.'
      }
    ],
    rules: [
      'Matches are played with high-grade heavy tennis balls on curated cricket turf/mats.',
      'Each innings consists of 6 overs per side, with strict time limits per over to ensure fast-paced action.',
      'A maximum of 2 overs can be bowled by any single bowler.',
      'Wide and No-Ball penalties: 1 extra run plus Free Hit awarded on front-foot no-balls.',
      'Female participants can play in cricket and also participate in individual and team events without restriction.',
      'Ties will be settled via a single Super-Over or sudden-death boundary countback.',
      'Match referees and umpires maintain absolute authority for field decisions and sportsmanship.'
    ],
    equipmentKit: [
      'Team jerseys with State Chapter insignia and ITPI Logo.',
      'Comfortable sports track wear / athletic sports kits with flat-sole sports shoes.',
      'Match tennis balls will be provided by the Host Chapter.',
      'Teams are encouraged to bring their own favorite bats, though standard bats will also be available.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '2:00 PM – 5:30 PM', stage: 'Round-Robin Group Fixtures' },
      { day: 'Day 2 (9 Jan)', time: '10:00 AM – 3:00 PM', stage: 'Group Stage Eliminators & Semi-Finals' },
      { day: 'Day 3 (10 Jan)', time: '11:00 AM – 1:00 PM', stage: 'Women\'s Championship Final' }
    ]
  },

  'badminton': {
    id: 'badminton',
    name: 'Badminton Championship',
    shortName: 'Badminton',
    category: 'Category 2: Team Games',
    badge: 'BWF Wooden Court',
    badgeColor: 'bg-blue-600',
    heroImage: sportBadminton,
    ballType: 'Feathered Tournament Shuttlecock',
    format: 'Singles, Doubles, Mixed Doubles & 50+ Veterans',
    squadSize: 'Maximum 8 Players per Chapter Team',
    dates: '8th – 10th January 2027',
    venue: 'Indoor Badminton Hall, Wooden Courts, Lucknow',
    governingRules: 'Badminton World Federation (BWF) Standard Regulations',
    matchDuration: 'Best of 3 games of 21 points each (rally-point scoring)',
    bowlingQuota: '7 Sub-events: MS, MD, WS, WD, XD, M50+S, M50+D',
    tagline: 'High-octane indoor racket championship played on international wooden courts.',
    overview: 'Hosted in an international-grade wooden indoor hall, Badminton features 7 dynamic sub-disciplines. To guarantee wide representation, the official brochure mandates that one participant can participate in a maximum of 2 sub-events.',
    ageComposition: [
      { category: 'Men 50+ Years', count: '2 Players', detail: 'Eligible for 50+ Veterans Singles/Doubles and Open categories.' },
      { category: 'Men 40+ Years', count: '2 Players', detail: 'Masters category planner athletes.' },
      { category: 'Men Below 50 Years', count: '3 Players', detail: 'Open singles and doubles competition.' },
      { category: 'Women (Age No Bar)', count: '3 Players', detail: 'Eligible for Women\'s Singles, Doubles, and Mixed Doubles.' }
    ],
    rules: [
      'Matches played in accordance with Badminton World Federation (BWF) rules.',
      'Each match consists of best-of-three games of 21 points with standard deuce rules (up to 30 points cap).',
      'The 7 Championship sub-events are: Men\'s Singles, Men\'s Doubles, Women\'s Singles, Women\'s Doubles, Mixed Doubles, Men\'s 50+ Singles, and Men\'s 50+ Doubles.',
      'CRITICAL BROCHURE RULE: One participant can participate in maximum 2 sub-events from the 7 categories.',
      'As the tournament is hosted on high-grade wooden courts, GUM-SOLE NON-MARKING SHOES ARE STRICTLY MANDATORY. Any player wearing running shoes or marking soles will not be allowed on court.',
      'Tournament-grade feathered shuttlecocks will be supplied by the host chapter.',
      'Players must report at the court 15 minutes before scheduled match calls.'
    ],
    equipmentKit: [
      'Gum-sole non-marking indoor badminton shoes are strictly mandatory.',
      'State Chapter athletic jerseys and shorts/skirts/trackwear.',
      'Players must bring their own certified badminton rackets.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 6:00 PM', stage: 'Men\'s & Women\'s Preliminary Rounds' },
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 6:00 PM', stage: 'Quarter-Finals & Mixed Doubles' },
      { day: 'Day 3 (10 Jan)', time: '8:30 AM – 1:00 PM', stage: 'Semi-Finals & Championship Finals' }
    ]
  },

  'table-tennis': {
    id: 'table-tennis',
    name: 'Table Tennis Championship',
    shortName: 'Table Tennis',
    category: 'Category 2: Team Games',
    badge: 'ITTF 3-Star Arena',
    badgeColor: 'bg-amber-600',
    heroImage: sportTableTennis,
    ballType: 'ITTF 40+ mm 3-Star White Plastic Balls',
    format: 'Singles, Doubles & Mixed Doubles',
    squadSize: 'Maximum 8 Players per Chapter Team',
    dates: '9th – 10th January 2027',
    venue: 'Indoor Sports Complex, Lucknow',
    governingRules: 'International Table Tennis Federation (ITTF) Standard Rules',
    matchDuration: 'Best of 5 games, 11 points format per game',
    bowlingQuota: '5 Sub-events: MS, MD, WS, WD, XD',
    tagline: 'Lightning-fast spin, reflexes, and tactical precision on ITTF tournament tables.',
    overview: 'Table Tennis brings rapid tactical warfare to the ITPI Sports Meet. With 5 distinct categories, players compete in best-of-5 sets under official ITTF laws. A strict jersey contrast rule ensures optimal visibility for all spectators and referees.',
    ageComposition: [
      { category: 'Men Above 50 Years', count: '2 Players', detail: 'Veterans category planners.' },
      { category: 'Men Above 40 Years', count: '2 Players', detail: 'Masters category planners.' },
      { category: 'Men Below 50 Years', count: '3 Players', detail: 'Open men singles and doubles.' },
      { category: 'Women (Age No Bar)', count: '3 Players', detail: 'Open women planners.' }
    ],
    rules: [
      'Conducted strictly under International Table Tennis Federation (ITTF) regulations.',
      'Matches played as Best of 5 games of 11 points each. In deuce (10-10), a 2-point clear lead is required.',
      'Sub-events: Men\'s Singles, Men\'s Doubles, Women\'s Singles, Women\'s Doubles, Mixed Doubles.',
      'Each player can participate in a maximum of 2 sub-events.',
      'WHITE T-SHIRTS/JERSEYS ARE STRICTLY FORBIDDEN to ensure visual contrast against the white 3-star balls.',
      'Service legality: Ball rested flat on open palm, tossed upward at least 16 cm without spin before striking.',
      'Indoor rubber-soled non-marking footwear mandatory inside the arena.'
    ],
    equipmentKit: [
      'ITTF-approved rubber paddle/blades (players must carry their own).',
      'Colored State Chapter sports jerseys (non-white).',
      'Non-marking indoor sports shoes.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 1:00 PM', stage: 'Group Matches & Singles Knockout' },
      { day: 'Day 2 (9 Jan)', time: '2:00 PM – 6:00 PM', stage: 'Doubles & Mixed Doubles Rounds' },
      { day: 'Day 3 (10 Jan)', time: '9:00 AM – 1:30 PM', stage: 'Semi-Finals & Grand Finals' }
    ]
  },

  'chess': {
    id: 'chess',
    name: 'Chess Championship',
    shortName: 'Chess',
    category: 'Category 3: Individual Games',
    badge: 'FIDE Rapid Swiss League',
    badgeColor: 'bg-purple-600',
    heroImage: sportChess,
    ballType: 'Staunton Wooden Sets & DGT Digital Clocks',
    format: '6-Round Swiss League Rapid Chess',
    squadSize: 'Maximum 2 Players per State Chapter',
    dates: '8th – 9th January 2027',
    venue: 'Convention Centre Chess Hall, Lucknow',
    governingRules: 'FIDE Laws of Chess (Rapid Chess Provisions)',
    matchDuration: '15 Minutes + 5 Seconds increment per move from move 1',
    bowlingQuota: 'Unified Leaderboard (Open Individual Category)',
    tagline: 'The battle of grand strategies and tactical foresight between analytical urban minds.',
    overview: 'Planners analyze city blueprints with strategic depth; on the 64 squares, they exercise the exact same foresight. The Chess Championship follows a 6-round Swiss League Rapid system where all nominees play every round regardless of wins or losses.',
    ageComposition: [
      {
        category: 'Open Individual Category',
        count: 'Max 2 Nominees per Chapter',
        detail: 'Open to all verified ITPI members irrespective of age or gender.'
      }
    ],
    rules: [
      'Governed by the FIDE Laws of Chess under Rapid Chess regulations.',
      'Tournament format: 6-Round Swiss League System. All competitors play all 6 rounds.',
      'Time Control: 15 minutes + 5 seconds increment per move starting from Move 1.',
      'Touch-Move rule strictly enforced: touching a piece intentionally obliges moving it if legal.',
      'Clocks must be pressed with the same hand that moves the piece.',
      'Zero Electronic Devices Policy: Smartwatches and mobile phones are strictly banned from the hall.',
      'Tie-Break criteria: FIDE Buchholz (Cut 1), Sonneborn-Berger, and Direct Encounter.',
      'Arbiters\' rulings on illegal moves or threefold repetition are final.'
    ],
    equipmentKit: [
      'Tournament Staunton wooden pieces, boards, and digital DGT clocks provided by Host Chapter.',
      'Formal / Smart casuals or Chapter attire.',
      'Quiet, air-conditioned hall setup.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 2:00 PM', stage: 'Rounds 1 & 2' },
      { day: 'Day 1 (8 Jan)', time: '3:00 PM – 5:30 PM', stage: 'Rounds 3 & 4' },
      { day: 'Day 2 (9 Jan)', time: '9:00 AM – 1:00 PM', stage: 'Rounds 5 & 6 (Final Rounds & Tie-Breaks)' }
    ]
  },

  'carrom': {
    id: 'carrom',
    name: 'Carrom Championship',
    shortName: 'Carrom',
    category: 'Category 3: Individual Games',
    badge: 'AICF Doubles Knockout',
    badgeColor: 'bg-emerald-600',
    heroImage: sportCarrom,
    ballType: '29-Inch Champion Boards & Tournament Strikers',
    format: 'Doubles Single-Elimination Knockout',
    squadSize: 'Maximum 1 Team of 2 Players per State Chapter',
    dates: '8th – 10th January 2027',
    venue: 'Indoor Recreation Arena, Lucknow',
    governingRules: 'All India Carrom Federation (AICF) Laws',
    matchDuration: 'Best of 3 boards or games up to 25 points limit',
    bowlingQuota: 'Doubles Team Format',
    tagline: 'Precision carom strikes, pocket control, and master cover shots.',
    overview: 'Carrom is one of India\'s most beloved precision parlor games. In Lucknow, delegates team up in doubles pairs to compete under AICF rules on championship boards.',
    ageComposition: [
      {
        category: 'Open Doubles Category',
        count: '2 Players (1 Team)',
        detail: 'Any two verified members nominated by the State Chapter Chairperson.'
      }
    ],
    rules: [
      'Conducted under official All India Carrom Federation (AICF) laws.',
      'Format: Doubles Single-Elimination Knockout.',
      'Matches played as best of three boards or games up to a 25 points limit.',
      'Points system: Winner of a board scores 1 point for each opponent coin remaining on board.',
      'Queen carries 3 points when properly covered with a coin of the player\'s color in the same or next shot.',
      'Once a team reaches 22 points, no queen points are credited.',
      'Striker release: Must touch both baselines and must not be pushed or dragged.',
      'Foul penalties: Sinking the striker incurs a 1-coin penalty placed in the center circle.'
    ],
    equipmentKit: [
      '29-inch champion boards, acrylic tournament strikers, and boric powder provided by host.',
      'Chapter team sportswear or comfortable casuals.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '12:00 PM – 5:00 PM', stage: 'Preliminary Knockout Rounds' },
      { day: 'Day 2 (9 Jan)', time: '10:00 AM – 4:00 PM', stage: 'Quarter-Finals & Semi-Finals' },
      { day: 'Day 3 (10 Jan)', time: '10:00 AM – 12:30 PM', stage: 'Grand Final & Bronze Match' }
    ]
  },

  'golf': {
    id: 'golf',
    name: 'Golf Invitational',
    shortName: 'Golf',
    category: 'Special Invitational Events',
    badge: 'Historic 18-Hole Greens',
    badgeColor: 'bg-teal-700',
    heroImage: sportGolf,
    ballType: 'Regulation Golf Balls (Max 14 Clubs)',
    format: '18-Hole Stroke Play / Stableford Invitational',
    squadSize: 'Max 5 Golfers: 2 Men, 2 Women, 1 50+ Veteran',
    dates: '9th – 10th January 2027',
    venue: 'Lucknow Golf Course, Lucknow',
    governingRules: 'The R&A and USGA Rules of Golf',
    matchDuration: 'Full 18 Holes Round at historic Lucknow Golf Club',
    bowlingQuota: 'Men, Women & Senior 50+ Categories',
    tagline: 'Elegance and precision amidst the lush historic greens of Lucknow Golf Course.',
    overview: 'Hosted at the prestigious Lucknow Golf Club, the Golf Invitational invites avid golfer-planners to compete in Stroke Play and Stableford formats under official USGA/R&A handicaps.',
    ageComposition: [
      { category: 'Men Category', count: '2 Golfers', detail: 'Open men planners.' },
      { category: 'Women Category', count: '2 Golfers', detail: 'Open women planners.' },
      { category: 'Senior Veterans (50+)', count: '1 Golfer', detail: 'Planners aged 50 years and above.' }
    ],
    rules: [
      'Played under The R&A and USGA Rules of Golf, supplemented by Lucknow Golf Club local rules.',
      'Format: 18-Hole Stroke Play / Stableford scoring based on verified club handicap.',
      'Strict Dress Code enforced by Lucknow Golf Club: Collared golf shirts, tailored trousers/shorts, and soft-spike golf shoes required. Denims and round-neck shirts prohibited.',
      'Maximum 14 clubs allowed in player\'s bag.',
      'Golf carts subject to availability with priority given to veteran planners.',
      'Scorecards must be cross-attested by playing markers and submitted directly to the scoring desk.'
    ],
    equipmentKit: [
      'Collared golf polo, golf trousers/bermudas, soft-spikes.',
      'Players should carry their own clubs, balls, and gloves.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '7:30 AM – 1:00 PM', stage: 'Round 1 Invitational Tee-Off' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Final Round & Putting Showcase' }
    ]
  },

  'tug-of-war': {
    id: 'tug-of-war',
    name: 'Tug of War Challenge',
    shortName: 'Tug of War',
    category: 'Informal Events',
    badge: 'Power & Camaraderie',
    badgeColor: 'bg-orange-600',
    heroImage: sportTugOfWar,
    ballType: '32mm Natural Manila Regulation Rope',
    format: 'Inter-Chapter Power Contest (Best of 3 Pulls)',
    squadSize: '8 Active Pullers + 2 Reserves per Chapter',
    dates: '9th January 2027 (Evening)',
    venue: 'Main Sports Complex Lawns, Lucknow',
    governingRules: 'Tug of War International Federation (TWIF) Directives',
    matchDuration: 'Best of 3 pulls per knockout match',
    bowlingQuota: 'Open Delegation Team',
    tagline: 'Roaring cheers, sheer collective strength, and exhilarating chapter pride.',
    overview: 'As twilight falls on Day 2, all 16 chapters gather on the main complex lawn for the high-energy Tug of War challenge. An informal event meant for maximum fellowship and laughter.',
    ageComposition: [
      {
        category: 'Mixed Delegation Squad',
        count: '8 Pullers',
        detail: 'Combination of planners and chapter delegates of all age groups.'
      }
    ],
    rules: [
      'Each team comprises 8 active pullers on the rope.',
      'Matches are played as best-of-three pulls on prepared turf.',
      'A pull is won when the center red ribbon is pulled across the 4-meter line on either side.',
      'Footwear rule: Standard flat rubber-soled sports shoes only. Spikes, cleats, or boots with heels are strictly banned.',
      'No wrapping the rope around wrists or waist (except the designated anchor/end puller).',
      'Informal event: Fosters interstate camaraderie; recognized with a special spirit trophy.'
    ],
    equipmentKit: [
      'Chapter colored jerseys and running shoes.',
      'Host chapter provides regulation 32mm Manila hemp rope and chalk grip.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '4:00 PM – 5:00 PM', stage: 'Inter-Chapter Knockout Pulls & Grand Finale' }
    ]
  },

  'sudoku': {
    id: 'sudoku',
    name: 'Sudoku & Logic Challenge',
    shortName: 'Sudoku & Logic',
    category: 'Informal Events',
    badge: 'Analytical Speed Grid',
    badgeColor: 'bg-indigo-600',
    heroImage: sportSudoku,
    ballType: 'Official WPF Printed Grid Challenge Booklets',
    format: '45-Minute Timed Analytical Speed Contest',
    squadSize: 'Open to All Delegates & Accompanying Family',
    dates: '9th January 2027 (Afternoon)',
    venue: 'Convention Hall / Seminar Lounge, Lucknow',
    governingRules: 'World Puzzle Federation (WPF) Standards',
    matchDuration: 'Single 45-Minute Timed Paper Examination',
    bowlingQuota: '4 Puzzle Grids: Easy, Medium, Hard, Diabolical',
    tagline: 'Testing numerical deduction, pattern recognition, and speed under time pressure.',
    overview: 'Designed for analytical minds, the Sudoku & Logic Championship challenges planners with 4 graded grids. Contestants score points for accurate digits and bonus points for early error-free submissions.',
    ageComposition: [
      {
        category: 'Open Championship',
        count: 'Open to All',
        detail: 'Open to all registered delegates, planners, and accompanied family members.'
      }
    ],
    rules: [
      'Single 45-minute timed competition session.',
      'Contestants receive a sealed puzzle booklet with 4 graded difficulty puzzles.',
      'Standard Sudoku rules: each row, column, and 3x3 box must contain digits 1 through 9 exactly once.',
      'Scoring: 100 points per correctly solved puzzle.',
      'Bonus points: 2 points awarded for each full unused minute upon verified error-free submission.',
      'Writing instruments: Pencils and erasers provided; no calculators or phones permitted.'
    ],
    equipmentKit: [
      'Official competition test paper booklets and stationery provided by host.',
      'Smart casual wear.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '4:00 PM – 5:00 PM', stage: 'Timed Championship & Score Auditing' }
    ]
  },

  'marathon': {
    id: 'marathon',
    name: '5K Heritage Marathon / Walk',
    shortName: '5K Heritage Run',
    category: 'Informal Events',
    badge: 'Riverfront Sunrise Run',
    badgeColor: 'bg-rose-600',
    heroImage: sportMarathon,
    ballType: 'Official RFID Timing Bibs & Finisher Medals',
    format: '5K Scenic Run & Fellowship Walk with Torch Relay',
    squadSize: 'Open to All Delegates, Planners & Families',
    dates: '8th January 2027 (10:30 AM)',
    venue: 'Gomti Riverfront Promenade to Heritage Core, Lucknow',
    governingRules: 'AFI Mass Participation Guidelines with Chip Timing',
    matchDuration: '5.0 Kilometers Measured Scenic Course',
    bowlingQuota: 'Mass Start following Mashal (Torch Relay) Lighting',
    tagline: 'A scenic 5-kilometer celebration of urban vitality along the Gomti Riverfront.',
    overview: 'Immediately following the ceremonial lighting of the sports flame (Mashal Run), participants embark on a 5-kilometer morning run and walk celebrating Lucknow’s architectural monuments and scenic Gomti riverfront promenade.',
    ageComposition: [
      { category: 'Open Men & Women Run', count: 'Unlimited', detail: 'Competitive 5K category with chip timing.' },
      { category: 'Veterans 50+ Run/Walk', count: 'Unlimited', detail: 'Special felicitations for senior planner participants.' }
    ],
    rules: [
      'Ceremonial start at 10:30 AM on Day 1 following the Torch Relay lighting.',
      'Participants must wear the official ITPI running jersey with their RFID bib pinned visibly on the chest.',
      'Hydration and electrolyte stations placed every 1 km with medical ambulances on standby.',
      'Commemorative finisher medals and digital certificates awarded to all who complete the 5 km course.',
      'Top 3 male and female runners receive special commemorative trophies.',
      'Informal community event: points do not count toward the overall Championship team trophy.'
    ],
    equipmentKit: [
      'Official ITPI running jersey / t-shirt and running shoes.',
      'Race bib, timing chip, and hydration kit provided by host chapter.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '10:00 AM – 10:20 AM', stage: 'Mashal Run (Ceremonial Torch Relay)' },
      { day: 'Day 1 (8 Jan)', time: '10:30 AM – 11:30 AM', stage: '5K Heritage Run & Finisher Ceremony' }
    ]
  }
};

export const TOURNAMENTS_LIST = Object.values(TOURNAMENTS_DATA);
