import aboutShowroomImg from '../assets/images/about-showroom.jpg';

export const companyInfo = {
  brandName: 'SriStar Silver',
  legalEntity: 'Sristar Sona Chandi Private Limited',
  tagline: "South India's No. 1 Silver Buyer",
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
  images: {
    showroom: aboutShowroomImg,
  },
  aboutStory: {
    headline: 'Honouring the Heritage & Value of Every Silver Piece',
    lead: 'SriStar Silver is South India’s dedicated buyer of silver jewellery, bullion, ancestral utensils, and scrap silver—built on integrity, cultural respect, and scientific precision.',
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
};
