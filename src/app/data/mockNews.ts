export type DecisionType = 'ignore' | 'monitor' | 'act';
export type DemographicType = 'student' | 'salaried' | 'business' | 'rural';

export interface NewsInterpretation {
  id: string;
  headline: string;
  source: string;
  publishedDate: string;
  category: string;
  decision: DecisionType;
  
  // Change Framework
  before: string;
  now: string;
  after: string;
  
  // Context
  context: string;
  
  // Impact by demographic
  impact: {
    student: string;
    salaried: string;
    business: string;
    rural: string;
  };
  
  // Decision details
  decisionDetail: string;
  actionDeadline?: string;
  
  // Full interpretation
  fullInterpretation: string;
  shortInterpretation: string;
  
  // Multi-language support
  hindiHeadline?: string;
  hindiShortInterpretation?: string;
}

export const mockNews: NewsInterpretation[] = [
  {
    id: '1',
    headline: 'RBI Increases Repo Rate by 25 Basis Points to 6.75%',
    hindiHeadline: 'आरबीआई ने रेपो रेट को 25 आधार अंक बढ़ाकर 6.75% किया',
    source: 'Economic Times',
    publishedDate: '2026-02-14',
    category: 'Economy',
    decision: 'monitor',
    
    before: 'Repo rate was 6.50%, home loan EMIs averaged ₹45,000 for a ₹50 lakh loan',
    now: 'Repo rate increased to 6.75%, banks likely to raise lending rates by 0.25%',
    after: 'Home loan EMIs may increase by ₹500-800, credit card interest rates will rise, fixed deposits may offer better returns',
    
    context: 'The repo rate is the interest rate at which RBI lends money to commercial banks. When it increases, banks typically increase their lending rates, making loans more expensive. This is done to control inflation by reducing spending.',
    
    impact: {
      student: 'Education loans will become slightly more expensive. If planning to take a loan, consider doing it before banks raise rates. Existing borrowers with floating rates will see EMI increases of ₹200-300 per lakh borrowed.',
      salaried: 'Home loan and personal loan EMIs will increase by ₹500-1,200 monthly for average loans. However, your savings accounts and fixed deposits may offer better interest rates (expect 0.25-0.5% increase). Good time to lock money in FDs.',
      business: 'Working capital loans and business loans will become costlier by 0.25-0.50%. Plan for increased interest outflow of ₹2,000-5,000 monthly per ₹10 lakh borrowed. Delay expansion plans requiring new loans if possible.',
      rural: 'Agricultural loans (Kisan Credit Card) rates may increase slightly, but government subsidies usually shield farmers from rate hikes. Minimal direct impact expected for most agricultural borrowers.'
    },
    
    decisionDetail: 'Monitor for the next 2-3 weeks. Banks will announce new rates soon. If you have planned loans, apply quickly. If you have savings, wait for FD rates to improve.',
    
    fullInterpretation: `The Reserve Bank of India raised the repo rate from 6.50% to 6.75%, a 25 basis point increase. This means borrowing will become more expensive across India.

**What Changed:**
Before: Repo rate was 6.50%, keeping borrowing costs moderate
Now: Increased to 6.75% to control rising inflation
After: Banks will likely increase loan rates, while deposit rates may improve

**Why This Matters:**
The RBI uses the repo rate to control inflation. When prices rise too quickly, they increase this rate to make borrowing expensive, which reduces spending and brings prices down. This is the third rate hike in the past year.

**How You're Affected:**
Existing loan EMIs (home, car, personal) will increase. A ₹50 lakh home loan will see EMI rise by ₹500-800. Credit cards will charge higher interest. However, savings and FD returns will improve, making it a good time to save.

**What To Do:**
Monitor your loan statements. Consider prepaying loans if you have surplus cash. Move savings to higher-interest FDs when banks announce new rates.`,

    shortInterpretation: 'RBI increased repo rate to 6.75% to control inflation. Your loan EMIs will rise by ₹500-1,200, but savings will earn better interest. Monitor for bank rate changes over next 2-3 weeks. Good time to prepay loans or lock money in FDs.',
    
    hindiShortInterpretation: 'आरबीआई ने महंगाई नियंत्रित करने के लिए रेपो रेट 6.75% कर दिया। आपकी लोन ईएमआई ₹500-1,200 बढ़ेगी, लेकिन बचत पर अधिक ब्याज मिलेगा। अगले 2-3 सप्ताह में बैंक दरों में बदलाव देखें।'
  },
  {
    id: '2',
    headline: 'New Education Policy Mandates AI Courses from Class 6',
    hindiHeadline: 'नई शिक्षा नीति में कक्षा 6 से AI पाठ्यक्रम अनिवार्य',
    source: 'The Hindu',
    publishedDate: '2026-02-13',
    category: 'Education',
    decision: 'act',
    
    before: 'AI and coding were optional subjects, available only in private schools or from Class 9 onwards',
    now: 'Government mandates AI fundamentals from Class 6 in all schools (CBSE, state boards) starting April 2026',
    after: 'Schools must train teachers, update curriculum, provide computer labs; students will learn AI basics, preparing them for future job market',
    
    context: 'Artificial Intelligence (AI) is technology that makes computers "think" and learn like humans. The government wants students to learn AI early because future jobs will require these skills. This follows similar moves by countries like China and Singapore.',
    
    impact: {
      student: 'Starting April 2026, you will have a new AI subject from Class 6. No prior computer knowledge needed - basics will be taught. This will help with college admissions and future jobs. No extra fees in government schools; private schools may charge ₹5,000-10,000 annually for materials.',
      salaried: 'If you have children in Class 6-12, they will learn AI starting next academic year. May need to buy a basic laptop/tablet (₹15,000-30,000) if school doesn\'t provide. This is beneficial for their career prospects. Consider it a good long-term investment.',
      business: 'If you run a school, you must implement AI curriculum by April 2026. Costs: teacher training (₹50,000-1 lakh), computer lab upgrades (₹2-5 lakhs), curriculum materials. Government grants available for government schools. Coaching centers can offer AI courses as new revenue stream.',
      rural: 'Government schools in rural areas will receive computers and internet from government. Your children will learn AI for free. This levels the playing field with city students. No action needed from parents - schools will arrange everything.'
    },
    
    decisionDetail: 'Action required by March 2026 if you have school-going children. Check with school about infrastructure. If private school, clarify additional fees. Consider buying basic computing device if affordable.',
    actionDeadline: 'March 2026',
    
    fullInterpretation: `The Ministry of Education announced that AI fundamentals will be mandatory from Class 6 starting April 2026 across all schools.

**What Changed:**
Before: AI/coding was optional, mostly in private schools
Now: Mandatory AI curriculum from Class 6 in all CBSE and state board schools
After: All students will have foundational AI knowledge, better prepared for future careers

**Why This Matters:**
Jobs are changing rapidly. By 2030, 65% of jobs will require digital skills including AI. Countries like China already teach AI from elementary school. India is catching up to ensure students aren't left behind. AI is becoming as fundamental as English or Math.

**How You're Affected:**
Students will learn how AI works, basic programming, and how to use AI tools responsibly. Schools need to train teachers and set up computer labs. Parents may need to invest in devices for home practice, though government schools will provide infrastructure.

**What To Do:**
Parents: Talk to your child's school about implementation plans and any fees. Students: Embrace this as a career advantage. Schools: Start teacher training immediately and apply for government infrastructure grants.`,

    shortInterpretation: 'AI becomes mandatory subject from Class 6 starting April 2026. Schools must provide infrastructure. Parents may need to buy laptop/tablet (₹15,000-30,000). Benefits students\' future careers significantly. Check with school about plans and fees by March 2026.',
    
    hindiShortInterpretation: 'अप्रैल 2026 से कक्षा 6 से AI अनिवार्य विषय होगा। स्कूल बुनियादी ढांचा देंगे। माता-पिता को लैपटॉप/टैबलेट (₹15,000-30,000) खरीदना पड़ सकता है। छात्रों के करियर के लिए लाभदायक। मार्च 2026 तक स्कूल से योजना और फीस के बारे में पूछें।'
  },
  {
    id: '3',
    headline: 'India Wins Border Dispute with Nepal at International Court',
    hindiHeadline: 'भारत ने अंतर्राष्ट्रीय न्यायालय में नेपाल के साथ सीमा विवाद जीता',
    source: 'India Today',
    publishedDate: '2026-02-12',
    category: 'International',
    decision: 'ignore',
    
    before: 'Kalapani border area (35 sq km) was disputed between India and Nepal since 2019',
    now: 'International Court ruled in India\'s favor, confirming Indian sovereignty over the region',
    after: 'Border tensions will reduce, trade routes remain unchanged, both countries committed to maintain friendly relations',
    
    context: 'Kalapani is a small strategic area in Uttarakhand near India-Nepal-China border. Both countries claimed it. The International Court of Justice (ICJ) is like a world court where countries resolve disputes peacefully instead of fighting.',
    
    impact: {
      student: 'No direct impact on daily life. Good current affairs knowledge for exams. Shows how countries resolve disputes peacefully through international law instead of conflict.',
      salaried: 'No impact on your work, taxes, or daily life. Nepal relations remain friendly. Trade and travel between countries unaffected. Just a diplomatic/legal matter resolved.',
      business: 'If you do business with Nepal, nothing changes. Trade routes and customs procedures remain the same. Improved relations may actually help future trade. No action needed.',
      rural: 'No impact unless you live in Uttarakhand border areas. For most rural residents across India, this is a distant diplomatic matter with no local effects.'
    },
    
    decisionDetail: 'You can safely ignore this news. It\'s a diplomatic matter with no direct impact on your daily life, finances, or decisions. Good to know for general awareness, but requires no action.',
    
    fullInterpretation: `The International Court of Justice ruled in favor of India in the Kalapani border dispute with Nepal, confirming Indian sovereignty over the 35 sq km strategic area.

**What Changed:**
Before: Area disputed since 2019, creating diplomatic tension
Now: Court ruled in India's favor legally
After: Border clearly defined, diplomatic tensions easing

**Why This Matters:**
This demonstrates how countries can resolve disputes through international law rather than conflict. The region is strategically important as it's near the India-Nepal-China tri-junction. The ruling strengthens India's position in the Himalayan region.

**How You're Affected:**
For most citizens, this has no direct impact. Trade, travel, and relations with Nepal remain unchanged. Both countries have committed to maintaining friendship. It's primarily a diplomatic and strategic matter.

**What To Do:**
No action needed. This is purely informational. Good to know for current affairs awareness, but doesn't require any decisions or changes in your daily life.`,

    shortInterpretation: 'International court ruled in India\'s favor in Kalapani border dispute with Nepal. Diplomatic tensions easing. No impact on trade, travel, or daily life for citizens. Both countries remain friendly. No action needed - purely informational.',
    
    hindiShortInterpretation: 'अंतर्राष्ट्रीय अदालत ने कालापानी सीमा विवाद में भारत के पक्ष में फैसला सुनाया। राजनयिक तनाव कम हो रहा है। व्यापार, यात्रा या दैनिक जीवन पर कोई प्रभाव नहीं। दोनों देश मित्रवत हैं। कोई कार्रवाई की आवश्यकता नहीं।'
  },
  {
    id: '4',
    headline: 'Minimum Support Price for Wheat Increased to ₹2,275 per Quintal',
    hindiHeadline: 'गेहूं के लिए न्यूनतम समर्थन मूल्य बढ़ाकर ₹2,275 प्रति क्विंटल किया गया',
    source: 'Business Standard',
    publishedDate: '2026-02-11',
    category: 'Agriculture',
    decision: 'act',
    
    before: 'MSP for wheat was ₹2,125 per quintal for 2025-26 season',
    now: 'Government increased MSP to ₹2,275 per quintal for 2026-27 season (₹150 increase)',
    after: 'Farmers will earn ₹1,500 more per acre, government procurement will cost additional ₹15,000 crores, wheat prices in market may increase by ₹2-3 per kg',
    
    context: 'MSP (Minimum Support Price) is the guaranteed minimum price at which government purchases crops from farmers. It protects farmers from price crashes. When MSP increases, farmers earn more, but food prices for consumers may also rise slightly.',
    
    impact: {
      student: 'Minimal direct impact. Wheat products (bread, biscuits) may become ₹5-10 more expensive. If your family farms wheat, good news - higher income. Hostel mess fees may increase slightly next year.',
      salaried: 'Household wheat/atta prices may increase by ₹2-3 per kg (₹40-60 more per month for average family). Budget ₹500-700 extra annually for wheat products. Impact is minimal compared to salary.',
      business: 'If you run a bakery, restaurant, or food business using wheat, raw material costs will increase by 5-7%. May need to adjust menu prices slightly. Stock up on wheat flour before prices rise if you have storage.',
      rural: 'EXCELLENT news for wheat farmers! You will earn ₹1,500 more per acre. For 5-acre farm, that\'s ₹7,500 extra income. Sell to government procurement centers for guaranteed MSP. Sowing season starts March - plan your crop now.'
    },
    
    decisionDetail: 'Wheat farmers: Plan sowing for March 2026. Register for government procurement. Non-farmers: Stock up on wheat/atta before prices rise in March-April. Business owners: Review pricing strategies for wheat-based products.',
    actionDeadline: 'March 2026 (sowing season)',
    
    fullInterpretation: `The government increased the Minimum Support Price (MSP) for wheat from ₹2,125 to ₹2,275 per quintal, a ₹150 increase for the 2026-27 crop season.

**What Changed:**
Before: MSP was ₹2,125/quintal, farmers earned less
Now: MSP increased to ₹2,275/quintal
After: Farmers get better income, consumer prices may rise slightly

**Why This Matters:**
MSP ensures farmers get fair prices for their crops regardless of market fluctuations. This increase helps farmers deal with rising costs of fertilizers, labor, and diesel. It's part of the government's commitment to doubling farmer income. However, it may lead to slightly higher food prices.

**How You're Affected:**
Wheat farmers will earn significantly more - about ₹1,500 extra per acre. Urban consumers will see marginal price increases in wheat products. The overall impact on household budgets is minimal (₹500-700 annually), but it's a substantial boost for farming families.

**What To Do:**
Farmers: Plan your wheat sowing for March. Register with local procurement centers. Non-farmers: Expect slight price increases in bread, roti, and wheat products from April onwards.`,

    shortInterpretation: 'Wheat MSP increased from ₹2,125 to ₹2,275 per quintal. Farmers earn ₹1,500 more per acre. Consumers will see ₹2-3/kg price increase (₹500-700 extra yearly). Farmers should plan sowing for March and register for procurement.',
    
    hindiShortInterpretation: 'गेहूं MSP ₹2,125 से बढ़ाकर ₹2,275 प्रति क्विंटल किया गया। किसानों को प्रति एकड़ ₹1,500 अधिक मिलेगा। उपभोक्ताओं को ₹2-3/किलो अधिक देना होगा (वार्षिक ₹500-700 अधिक)। किसान मार्च में बुवाई की योजना बनाएं।'
  },
  {
    id: '5',
    headline: 'India Crosses 100 GW Solar Power Capacity Milestone',
    hindiHeadline: 'भारत ने 100 GW सौर ऊर्जा क्षमता का मील का पत्थर पार किया',
    source: 'The Times of India',
    publishedDate: '2026-02-10',
    category: 'Energy',
    decision: 'monitor',
    
    before: 'India had 85 GW solar capacity in 2025, dependent on coal for 55% of electricity',
    now: 'Solar capacity reached 100 GW, now provides 15% of India\'s total electricity',
    after: 'Electricity costs may decrease, rooftop solar becomes more popular, coal dependency reducing, better air quality expected',
    
    context: 'GW (Gigawatt) is a unit measuring electricity generation capacity. 100 GW can power about 100 million homes. Solar power is clean energy from sunlight - no pollution, no fuel cost. More solar means cheaper, cleaner electricity.',
    
    impact: {
      student: 'No immediate impact, but long-term benefits: cleaner air, potential career opportunities in renewable energy sector (fastest growing industry). Solar energy will be part of your curriculum soon.',
      salaried: 'Electricity bills may gradually decrease over 2-3 years as solar is cheaper than coal power. Good time to consider rooftop solar (government subsidy of 40% available). Investment: ₹60,000-1 lakh after subsidy, saves ₹1,500-2,500 monthly.',
      business: 'If you have commercial space, install rooftop solar now. Government offers 20% subsidy. Reduces electricity costs by 40-60%. Payback period: 4-5 years. Also improves your green credentials with customers.',
      rural: 'Solar pumps for agriculture becoming more accessible. Government provides 60% subsidy. A solar pump costs ₹1.5-2 lakhs (₹60,000-80,000 after subsidy), eliminates diesel costs of ₹3,000-5,000 monthly. Check with agriculture department.'
    },
    
    decisionDetail: 'Monitor government subsidy schemes for rooftop solar. As capacity increases, subsidies may improve. Good time to explore solar installation if you own property. Expect electricity price benefits in 2-3 years.',
    
    fullInterpretation: `India achieved a major milestone by crossing 100 GW of installed solar power capacity, now contributing 15% of the country's total electricity generation.

**What Changed:**
Before: 85 GW solar capacity, heavy coal dependence
Now: 100 GW solar capacity achieved
After: Moving toward cleaner, cheaper electricity; reduced coal dependence

**Why This Matters:**
Solar power is clean (no pollution) and becoming cheaper than coal. More solar capacity means lower electricity costs for everyone and better air quality in cities. India is now the third-largest solar power producer globally, after China and the USA.

**How You're Affected:**
Over the next 2-3 years, electricity bills may decrease as solar power is cheaper to generate. This is a good time to invest in rooftop solar with government subsidies. Farmers can benefit from solar pumps. The renewable energy sector is creating lakhs of jobs.

**What To Do:**
Homeowners: Explore rooftop solar with government subsidies. Farmers: Check eligibility for solar pump subsidies. Students: Consider renewable energy careers. Monitor for updated subsidy schemes.`,

    shortInterpretation: 'India hit 100 GW solar capacity, providing 15% of electricity. Bills may decrease in 2-3 years. Good time to install rooftop solar (40% government subsidy). Solar pumps for farmers available with 60% subsidy. Monitor for new schemes.',
    
    hindiShortInterpretation: 'भारत ने 100 GW सौर क्षमता हासिल की, जो 15% बिजली प्रदान करती है। 2-3 वर्षों में बिल कम हो सकते हैं। रूफटॉप सोलर लगाने का अच्छा समय (40% सरकारी सब्सिडी)। किसानों के लिए सोलर पंप 60% सब्सिडी के साथ उपलब्ध।'
  }
];
