import silverJewelleryImg from '../assets/images/silver-jewellery.jpg';
import silverCoinsImg from '../assets/images/silver-coins-bars.jpg';
import silverUtensilsImg from '../assets/images/silver-utensils.jpg';
import silverScrapImg from '../assets/images/silver-scrap.jpg';
import xrfTestingImg from '../assets/images/xrf-testing.jpg';
import aboutShowroomImg from '../assets/images/about-showroom.jpg';
import heroSilverImg from '../assets/images/hero-silver.jpg';

export const companyInfo = {
  brandName: 'SriStar Silver',
  legalEntity: 'Sristar Sona Chandi Private Limited',
  tagline: "South India's Premier Silver Buyer",
  certification: 'ISO-Certified Precious Metals Enterprise',
  establishedYear: 2019,
  founders: ['Mr. Srikanth V. Nalige', 'Mr. Manjappa Bidaragaddi'],
  phoneDisplay: '+91 6366 333 444',
  phoneHref: 'tel:+916366333444',
  whatsappNumber: '916366333444',
  whatsappHref:
    'https://wa.me/916366333444?text=Hello%20SriStar%20Silver%2C%20I%20would%20like%20to%20enquire%20about%20selling%20silver.',
  email: 'support@sristarsilver.com',
  emailHref: 'mailto:support@sristarsilver.com',
  website: 'https://www.sristarsilver.com',
  hours: {
    weekdays: 'Mon – Sat: 9:30 AM – 7:00 PM',
    sunday: 'Sunday: 10:00 AM – 6:00 PM',
  },
  headOffice: {
    title: 'Head Office — Malleshwaram, Bengaluru',
    address:
      '#280/1, Anniamma Arcade, 2nd Floor, Sampige Road, 18th Cross Road Signal, Malleshwaram, Bengaluru, Karnataka – 560003',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Anniamma+Arcade+Sampige+Road+18th+Cross+Malleshwaram+Bengaluru+560003',
  },
  serviceStates: ['Karnataka', 'Tamil Nadu', 'Telangana', 'Andhra Pradesh'],
  turnaroundTime: 'Within 30 Minutes',
  images: {
    hero: heroSilverImg,
    showroom: aboutShowroomImg,
    xrfTesting: xrfTestingImg,
  },
  stats: [
    { value: '10+', label: 'South India Branches' },
    { value: '100%', label: 'Live XRF Transparency' },
    { value: '30 Min', label: 'Evaluation & Payout' },
    { value: 'Zero', label: 'Hidden Deductions' },
  ],
  aboutStory: {
    headline: 'Honouring the Heritage & Value of Every Silver Piece',
    lead: 'SriStar Silver is South India’s dedicated buyer of silver jewellery, bullion, ancestral utensils, and scrap silver—built on integrity, cultural respect, and scientific precision.',
    paragraphs: [
      'Operating under the ISO-certified enterprise Sristar Sona Chandi Private Limited—founded in 2019 by Mr. Srikanth V. Nalige and Mr. Manjappa Bidaragaddi—SriStar Silver serves families, collectors, and small traders across Karnataka, Tamil Nadu, Telangana, and Andhra Pradesh.',
      'In South Indian households, silver carries deep cultural, spiritual, and generational significance—from ceremonial pooja articles and heirloom dining sets to bridal anklets and investment bars. Our specialists handle every item with dignity and complete transparency.',
      'Every evaluation takes place directly in front of you using calibrated XRF (X-Ray Fluorescence) technology and certified digital scales, ensuring fair valuation aligned with current online silver market rates and immediate settlement via Cash, RTGS, or IMPS.',
    ],
    values: [
      {
        title: 'Integrity in Evaluation',
        description:
          'Non-destructive XRF purity analysis and precision weighing conducted live in front of you.',
      },
      {
        title: 'Cultural Respect',
        description:
          'Thoughtful handling of ancestral heirlooms, temple articles, and family pooja silverware.',
      },
      {
        title: 'Long-Term Trust',
        description:
          'Clear documentation, zero hidden deductions, and straightforward online-rate pricing.',
      },
    ],
  },
  whatWeBuy: [
    {
      id: 'jewellery',
      title: 'Silver Jewellery',
      subtitle: 'Traditional, Antique & Contemporary',
      image: silverJewelleryImg,
      summary:
        'We buy old, modern, traditional, and heirloom silver ornaments across all regional designs and purities.',
      items: [
        'Traditional anklets (payal / kolusu) & toe rings',
        'Silver bangles, waistbands (vaddanam / oddiyanam) & chains',
        'Oxidised, temple & contemporary sterling jewellery',
        'Bridal & antique family ornaments',
      ],
      purityRange: '70% – 92.5% Sterling',
    },
    {
      id: 'coins-bars',
      title: 'Silver Coins & Bars',
      subtitle: 'Bullion, Medallions & Collectibles',
      image: silverCoinsImg,
      summary:
        'Instant market-linked payouts for investment-grade bullion bars, minted coins, and commemorative medallions.',
      items: [
        '999 fine silver bullion bars & biscuits',
        'Bank-issued & jeweller-minted silver coins',
        'Festive Lakshmi-Ganesha medallions & gift coins',
        'Assayed & unassayed bullion pieces',
      ],
      purityRange: '91.6% – 99.9% Fine',
    },
    {
      id: 'utensils',
      title: 'Silver Utensils',
      subtitle: 'Pooja Articles & Household Silverware',
      image: silverUtensilsImg,
      summary:
        'Respectful evaluation and top market value for household silver dinnerware, ceremonial vessels, and pooja items.',
      items: [
        'Pooja kalash, deepam lamps, bells & kumkum boxes',
        'Silver thalis, bowls, tumblers & water vessels',
        'Ceremonial trays, cups & wedding gift sets',
        'Vintage family silverware & temple articles',
      ],
      purityRange: '65% – 92.5% Purity',
    },
    {
      id: 'scrap',
      title: 'Scrap Silver',
      subtitle: 'Broken, Tarnished & Damaged Items',
      image: silverScrapImg,
      summary:
        'Even broken, bent, tarnished, or incomplete silver pieces retain full intrinsic precious-metal value.',
      items: [
        'Broken silver chains, clasps & single earrings',
        'Tarnished, dented, or melted silver lumps',
        'Industrial & workshop silver offcuts',
        'Old silver items in any physical condition',
      ],
      purityRange: 'All Purities Tested via XRF',
    },
  ],
  whyChooseUs: [
    {
      id: 'transparent',
      title: '100% Transparent Evaluation',
      description:
        'Watch every step of XRF purity testing and digital weighing live at our counter—nothing happens behind closed doors.',
    },
    {
      id: 'no-deductions',
      title: 'No Hidden Deductions',
      description:
        'Receive clear, itemised quotations tied to current market rates with zero surprise fees or unexplained melting cuts.',
    },
    {
      id: 'sentiments',
      title: 'Respect for Sentiments',
      description:
        'We understand the emotional and traditional significance attached to ancestral jewellery and family pooja silverware.',
    },
    {
      id: 'expertise',
      title: 'South India Expertise',
      description:
        'Deep familiarity with regional silver traditions and alloys across Karnataka, Tamil Nadu, Telangana, and Andhra Pradesh.',
    },
    {
      id: 'quick',
      title: 'Quick 30-Minute Service',
      description:
        'From greeting and XRF testing to final payout via Cash, RTGS, or IMPS, most transactions complete within 30 minutes.',
    },
    {
      id: 'family-friendly',
      title: 'Family-Friendly Lounge',
      description:
        'Calm, secure, private evaluation lounges welcoming families, elders, and institutional trustees with courteous guidance.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Visit a SriStar Silver Branch',
      shortTitle: 'Visit the Store',
      duration: '~5 mins',
      description:
        'Bring your silver jewellery, coins, bars, utensils, or scrap silver to your nearest SriStar Silver branch along with valid Government photo ID.',
      highlights: [
        'Walk in or schedule ahead via phone / WhatsApp',
        'Private, secure, family-friendly consultation desk',
        'Preliminary visual inspection of all items',
      ],
    },
    {
      step: '02',
      title: 'Live XRF Purity Testing',
      shortTitle: 'Silver Testing',
      duration: '~10 mins',
      description:
        'Your silver is weighed on a calibrated digital scale and tested right in front of you using advanced non-destructive XRF (X-Ray Fluorescence) machines.',
      highlights: [
        'Non-destructive testing — no damage to intact items',
        'Exact purity percentage displayed live on screen',
        'Dust, wax, or non-metallic attachments separated transparently',
      ],
    },
    {
      step: '03',
      title: 'Transparent Market Valuation',
      shortTitle: 'Silver Valuation',
      duration: '~5 mins',
      description:
        'We calculate your exact payout using the certified net silver weight, XRF purity reading, and the day’s prevailing online silver market rate.',
      highlights: [
        'Formula: Net Weight × Purity % × Current Market Rate',
        'Zero hidden deductions or processing surprises',
        'No obligation to sell if you prefer to think it over',
      ],
    },
    {
      step: '04',
      title: 'Instant Payment Settlement',
      shortTitle: 'Quick Money Transfer',
      duration: '~10 mins',
      description:
        'Once you approve the valuation, receive immediate settlement via Cash (within statutory limits) or instant bank transfer via RTGS / IMPS.',
      highlights: [
        'Immediate RTGS / IMPS bank credit or Cash payout',
        'Official purchase invoice and documentation provided',
        'Entire experience completed smoothly in ~30 minutes',
      ],
    },
  ],
  faqs: [
    {
      question: 'How does SriStar Silver test the purity of my silver?',
      answer:
        'We use advanced XRF (X-Ray Fluorescence) spectrometry machines right in front of you. It determines the exact elemental purity percentage quickly and non-destructively, without damaging your jewellery or utensils.',
    },
    {
      question: 'How long does the complete selling process take?',
      answer:
        'Most evaluations and payouts are completed within approximately 30 minutes—covering document verification, live weighing, XRF testing, transparent valuation, and instant transfer.',
    },
    {
      question: 'What types of silver items can I sell?',
      answer:
        'We buy silver jewellery (anklets, bangles, chains, antique pieces), silver coins and 999 bullion bars, household and pooja silver utensils (thalis, kalash, deepam lamps), and broken or tarnished scrap silver.',
    },
    {
      question: 'How is my final payout calculated?',
      answer:
        'Your payout is calculated transparently from three clear figures: Net Silver Weight (grams) × Certified XRF Purity (%) × Current Online Silver Market Rate, with zero hidden deductions.',
    },
    {
      question: 'What payment methods are available?',
      answer:
        'You can choose immediate bank transfer via RTGS or IMPS directly to your bank account, or cash payout subject to applicable statutory guidelines.',
    },
    {
      question: 'What documents should I bring to the branch?',
      answer:
        'Please carry a valid Government-issued photo ID and address proof (such as Aadhaar Card, PAN Card, Passport, or Driving Licence) along with original purchase bills if available.',
    },
  ],
};
