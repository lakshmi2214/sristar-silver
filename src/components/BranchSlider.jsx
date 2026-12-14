import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import bangaloreMainImg from '../assets/images/Bangalore main (1).png';
import bangaloreMargosaImg from '../assets/images/Bangalore new office (1).webp';
import chennaiImg from '../assets/images/Chennai (1).jpg';
import davanagereImg from '../assets/images/Davanagere branch.png';
import hassanImg from '../assets/images/hassan  web.png';
import haveriImg from '../assets/images/haveri.png';
import hubliImg from '../assets/images/Hubli 2.jpg';
import hydImg from '../assets/images/hyd.png';
import mangaloreImg from '../assets/images/Mangalore (1).png';
import mysuruImg from '../assets/images/Mysuru (1).jpeg';
import shivamoggaImg from '../assets/images/Shivamoga (1).png';
import tumkurImg from '../assets/images/Tumkur (1).png';
import vishakapatnamImg from '../assets/images/vishakapatnam.jpeg';
import showroomFallbackImg from '../assets/images/about-showroom.jpg';
import './BranchSlider.css';

export const branches = [
  {
    name: 'Raichur',
    state: 'Karnataka',
    locality: 'Gunj Road',
    address: '12-10-18/1A, 1st Floor, Gunj Road, Near Vaikuntam Complex, Raichur, Karnataka - 584101',
    mapLink: 'https://www.google.com/maps?cid=11774385923747790179',
    img: showroomFallbackImg,
  },
  {
    name: 'Hubli',
    state: 'Karnataka',
    locality: 'Tirumala Trade Centre',
    address: 'Shop No 40, Ground Floor, Tirumala Trade Centre, Neeligin Rd, Deshpande Nagar, Hubballi, Karnataka - 580029',
    mapLink:
      'https://www.google.com/maps/place/SRISTAR+GOLD+COMPANY/@15.357199,75.1310656,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb8d7a28ebc47b7:0x8c849cca35e02a74!8m2!3d15.357199!4d75.1310656!16s%2Fg%2F11w975x8c9?entry=ttu',
    img: hubliImg,
  },
  {
    name: 'Haveri',
    state: 'Karnataka',
    locality: 'Hosamani Siddappa Circle',
    address: 'Gudagar Complex, 1st Floor, Hosamani Siddappa Circle, Beside KGP Jewelry, Haveri, Karnataka - 581110',
    mapLink: 'https://www.google.com/maps?cid=7073864513985154453',
    img: haveriImg,
  },
  {
    name: 'Hyderabad',
    state: 'Telangana',
    locality: 'Vajra Residency',
    address: '203 A Block, 1st Floor, Musheerabad Main Road, Bakaram, Kavadiguda, Hyderabad, Telangana - 500080',
    mapLink:
      'https://www.google.com/maps/place/Sristar+Gold+Company+-+Gold+Buyers+in+Hyderabad/@17.4146159,78.4950748,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb99ed2c37a49f:0x532640615a1e00e1!8m2!3d17.4146159!4d78.4950748!16s%2Fg%2F11ldwnjdrn?entry=ttu',
    img: hydImg,
  },
  {
    name: 'Malleshwaram',
    state: 'Karnataka',
    locality: '18th Cross, Bengaluru',
    address: '280/1, Anniamma Arcade, 2nd Floor, Sampige Road, 18th Cross Rd, Malleshwaram, Bengaluru, Karnataka - 560003',
    mapLink: 'https://www.google.com/maps?cid=5659525506327706319',
    img: bangaloreMainImg,
  },
  {
    name: 'Margosa Road',
    state: 'Karnataka',
    locality: '13th Cross, Bengaluru',
    address: '2nd Floor, Margosa Building, 13th Cross Rd, Margosa Rd, Opp. City Union Bank, Malleshwaram, Bengaluru, Karnataka - 560003',
    mapLink: 'https://www.google.com/maps?cid=3177270931942907109',
    img: bangaloreMargosaImg,
  },
  {
    name: 'Chennai',
    state: 'Tamil Nadu',
    locality: 'Mount Road',
    address: 'No 9, JV White House, 1st Floor, Blackers Road, Anna Salai, Chennai, Tamil Nadu - 600002',
    mapLink: 'https://www.google.com/maps?cid=11875633271979551316',
    img: chennaiImg,
  },
  {
    name: 'Shivamogga',
    state: 'Karnataka',
    locality: 'NT Road',
    address: '89/1 - 1066/1 28, NT Rd, Opp. Urdu School, R.M.L Nagar, Milagatta, Shivamogga, Karnataka - 577202',
    mapLink:
      'https://www.google.com/maps/place/SriStar+gold+company/@13.9298,75.5681,17z/data=!3m1!4b1!4m6!3m5!1s0x3bbba9005d46f147:0x8035c179540d9d49!8m2!3d13.9298!4d75.5681!16s%2Fg%2F11vywv92l6?entry=ttu',
    img: shivamoggaImg,
  },
  {
    name: 'Mangalore',
    state: 'Karnataka',
    locality: 'Pioneer Complex',
    address: 'D/No 20-3-293-26, Pioneer Complex, Maidan Rd, Near State Bank, Mangaluru, Karnataka - 575001',
    mapLink:
      'https://www.google.com/maps/place/SriStar+Gold+Company+-+Mangalore/@12.8696988,74.8453076,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba35b30cbab81cb:0x76c49c1eebd93a5b!8m2!3d12.8696988!4d74.8453076!16s%2Fg%2F11kjz98wsy?entry=ttu',
    img: mangaloreImg,
  },
  {
    name: 'Davanagere',
    state: 'Karnataka',
    locality: 'PB Road',
    address: '150/3A, PB Rd, Opposite Reliance Smart Bazar, KB Extension, Davanagere, Karnataka - 577002',
    mapLink:
      'https://www.google.com/maps/place/Sristar+Gold+Company+-+Davanagere/@14.4715423,75.926418,17z/data=!3m1!4b1!4m6!3m5!1s0x3bba2515fc9279fd:0xce8c17d22e85f3d1!8m2!3d14.4715423!4d75.926418!16s%2Fg%2F11w8xd4g4l?entry=ttu',
    img: davanagereImg,
  },
  {
    name: 'Tumkur',
    state: 'Karnataka',
    locality: 'Honnavar Hwy',
    address: 'Honnavar Hwy, Opposite Tumkur University College, Venkatesh Rao Colony, Tumakuru, Karnataka - 572103',
    mapLink:
      'https://www.google.com/maps/place/SriStar+Gold+Company+-+Tumkuru/@13.3365651,77.1223788,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb02dad3794a4a3:0xe8f6c8b327c49449!8m2!3d13.3365651!4d77.1223788!16s%2Fg%2F11z1_wv_lm?entry=ttu',
    img: tumkurImg,
  },
  {
    name: 'Mysuru',
    state: 'Karnataka',
    locality: 'Sunnadakeri 4th Cross',
    address: 'No. 912, Susheel Building, 2nd Floor, Sunnadakeri 4th Cross, N S Road, Opp. Nakshatra Complex, Mysuru, Karnataka - 570024',
    mapLink: 'https://www.google.com/maps?cid=2297960209920821429',
    img: mysuruImg,
  },
  {
    name: 'Hassan',
    state: 'Karnataka',
    locality: 'AVK College Road',
    address: 'S J Complex, 1st Floor, Opp. Sanman Residency, AVK College Rd, Rangoli Halla, Hassan, Karnataka - 573201',
    mapLink: 'https://www.google.com/maps?cid=8944898489473468386',
    img: hassanImg,
  },
  {
    name: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    locality: 'Dwaraka Nagar',
    address: 'Shop No. 16 & 17, Anurathna Complex, D.No. 47-7-28, 4th Lane, Dwaraka Nagar, B.V.K College Road, Visakhapatnam, Andhra Pradesh - 530016',
    mapLink: 'https://www.google.com/maps?cid=15637052758369420253',
    img: vishakapatnamImg,
  },
];

export function getMapUrl(branch) {
  if (branch.mapLink && branch.mapLink.trim() !== '') {
    return branch.mapLink;
  }
  const fullQuery = `SriStar Silver - ${branch.name}, ${branch.locality}, ${branch.address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullQuery)}`;
}

function getSlidesPerView(width) {
  if (width >= 1180) return 4;
  if (width >= 860) return 3;
  if (width >= 580) return 2;
  return 1;
}

export default function BranchSlider() {
  const [slidesPerView, setSlidesPerView] = useState(() => getSlidesPerView(window.innerWidth));
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, branches.length - slidesPerView);

  useEffect(() => {
    function handleResize() {
      const nextCount = getSlidesPerView(window.innerWidth);
      setSlidesPerView(nextCount);
      setActiveIndex((prev) => Math.min(prev, Math.max(0, branches.length - nextCount)));
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  function handlePrev() {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }

  return (
    <section
      className="branch-sec"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="branch-head">
          <span className="eyebrow-line">Our Network</span>
          <h2>Branches</h2>
          <span className="branch-divider" />
        </div>

        <div className="branch-slider">
          <button
            type="button"
            className="nav-arrow prev"
            onClick={handlePrev}
            aria-label="Previous branches"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="slider-viewport">
            <div
              className="slider-track"
              style={{
                transform: `translate3d(-${(activeIndex * 100) / slidesPerView}%, 0, 0)`,
              }}
            >
              {branches.map((branch, idx) => (
                <div
                  className="branch-slide"
                  key={branch.name + idx}
                  style={{ flex: `0 0 ${100 / slidesPerView}%` }}
                >
                  <article className="branch-card">
                    <div className="branch-photo">
                      <img
                        src={branch.img}
                        alt={`${branch.name} - ${branch.locality}`}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = showroomFallbackImg;
                        }}
                      />
                    </div>

                    <svg className="branch-curve" viewBox="0 0 320 250" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id={`branchCurveGold-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#d4b058" stopOpacity="0.95" />
                          <stop offset="50%" stopColor="#efd88d" stopOpacity="1" />
                          <stop offset="100%" stopColor="#c59938" stopOpacity="0.9" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 116,0 C 138,72 122,158 64,250 L 320,250 L 320,0 Z"
                        fill="#ffffff"
                      />
                      <path
                        d="M 116,0 C 138,72 122,158 64,250 L 70,250 C 127,158 143,72 120,0 Z"
                        fill={`url(#branchCurveGold-${idx})`}
                      />
                    </svg>

                    <div className="branch-body">
                      <div className="branch-details">
                        <span className="pin-badge">
                          <MapPin size={16} strokeWidth={2.4} />
                        </span>
                        <h3>{branch.name}</h3>
                        <p>{branch.address}</p>
                      </div>

                      <a
                        href={getMapUrl(branch)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dir-btn"
                      >
                        <span>Get Directions</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="nav-arrow next"
            onClick={handleNext}
            aria-label="Next branches"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="slider-dots">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              className={activeIndex === idx ? 'slider-dot active' : 'slider-dot'}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
