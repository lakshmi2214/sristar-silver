import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import logoImg from '../assets/images/sristar-silver-logo.png';
import showroomFallbackImg from '../assets/images/about-showroom.jpg';
import './BranchSlider.css';

/*
 * Replace any entry below with your local branch storefront imports when adding images, e.g.:
 * import raichurImg from '../assets/images/branches/raichur.jpg';
 */
const branchImages = {
  raichur: 'https://www.sristarsilver.com/images/Raichur.webp',
  hubli: 'https://www.sristarsilver.com/images/hubli.webp',
  haveri: 'https://www.sristarsilver.com/images/Haveri.PNG',
  hyderabad: 'https://www.sristarsilver.com/images/Hydrabad%20Vajra.PNG',
  bengaluruMalleshwaram: 'https://www.sristarsilver.com/images/Bangalore.webp',
  bengaluruMargosa: showroomFallbackImg,
  chennai: 'https://www.sristarsilver.com/images/Chennai.webp',
  shivamogga: 'https://www.sristarsilver.com/images/Shivamogga.webp',
  mangalore: 'https://www.sristarsilver.com/images/Mangalore.jpeg',
  davanagere: 'https://www.sristarsilver.com/images/Davangere.webp',
  tumkur: showroomFallbackImg,
  mysuru: showroomFallbackImg,
  hassan: showroomFallbackImg,
  vishakapatnam: showroomFallbackImg,
};

const branches = [
  {
    name: 'RAICHUR',
    locality: 'Gunj Road',
    address: '12-10-18/1A, 1st Floor, Gunj Road, Near Vaikuntam Complex, Raichur - 584101',
    mapLink: 'https://maps.google.com/?cid=11774385923747790179',
    img: branchImages.raichur,
  },
  {
    name: 'HUBLI',
    locality: 'Tirumala Trade Centre',
    address: 'Shop No 40, Ground Floor, Tirumala Trade Centre, Neeligin Rd, Deshpande Nagar, Hubballi, Karnataka 580029',
    mapLink:
      'https://www.google.com/maps/place/SRISTAR+GOLD+COMPANY/@15.357199,75.1310656,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb8d7a28ebc47b7:0x8c849cca35e02a74!8m2!3d15.357199!4d75.1310656!16s%2Fg%2F11w975x8c9?entry=ttu',
    img: branchImages.hubli,
  },
  {
    name: 'HAVERI',
    locality: 'Hosamani Siddappa Circle',
    address: 'Gudagar Complex, 1st Floor Hosamani Siddappa Circle Beside KGP Jewelry, Haveri - 581110',
    mapLink: 'https://maps.google.com/?cid=7073864513985154453',
    img: branchImages.haveri,
  },
  {
    name: 'HYDERABAD',
    locality: 'Vajra Residency',
    address: '203 A Block 1st Floor, Musheerabad Main Road, Bakaram, Kavadiguda, Hyderabad, Telangana 500080',
    mapLink:
      'https://www.google.com/maps/place/Sristar+Gold+Company+-+Gold+Buyers+in+Hyderabad/@17.4146159,78.4950748,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb99ed2c37a49f:0x532640615a1e00e1!8m2!3d17.4146159!4d78.4950748!16s%2Fg%2F11ldwnjdrn?entry=ttu',
    img: branchImages.hyderabad,
  },
  {
    name: 'BENGALURU',
    locality: '18th Cross, Malleshwaram',
    address: '280/1, Anniamma Arcade, Sampige Road, 18th Cross Rd, Malleshwaram, Bengaluru, Karnataka 560003',
    mapLink: 'https://maps.google.com/?cid=5659525506327706319',
    img: branchImages.bengaluruMalleshwaram,
  },
  {
    name: 'BENGALURU',
    locality: 'Margosa Road',
    address:
      '2nd Floor, Margosa Building, 13th Cross Road, Margosa Rd, opp. City Union Bank, Malleshwaram, Bengaluru, Karnataka 560003',
    mapLink: 'https://maps.google.com/?cid=3177270931942907109',
    img: branchImages.bengaluruMargosa,
  },
  {
    name: 'CHENNAI',
    locality: 'Mount Road',
    address: 'No 9, JV White House, 1st Floor, Blackers Road, Anna Salai, Chennai, Tamil Nadu 600002',
    mapLink: 'https://maps.google.com/?cid=11875633271979551316',
    img: branchImages.chennai,
  },
  {
    name: 'SHIVAMOGGA',
    locality: 'NT Road',
    address: '89/1 - 1066/1 28, NT Rd, opp. URDU SCHOOL, R.M.L Nagar, Milagatta, Shivamogga, Karnataka 577202',
    mapLink:
      'https://www.google.com/maps/place/SriStar+gold+company/@13.9298,75.5681,17z/data=!3m1!4b1!4m6!3m5!1s0x3bbba9005d46f147:0x8035c179540d9d49!8m2!3d13.9298!4d75.5681!16s%2Fg%2F11vywv92l6?entry=ttu',
    img: branchImages.shivamogga,
  },
  {
    name: 'MANGALORE',
    locality: 'Pioneer Complex',
    address: 'D/No - 20-3-293-26, Maidan Rd, near State Bank, Uppinagadi Village, Mangaluru, Karnataka 575001',
    mapLink:
      'https://www.google.com/maps/place/SriStar+Gold+Company+-+Mangalore/@12.8696988,74.8453076,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba35b30cbab81cb:0x76c49c1eebd93a5b!8m2!3d12.8696988!4d74.8453076!16s%2Fg%2F11kjz98wsy?entry=ttu',
    img: branchImages.mangalore,
  },
  {
    name: 'DAVANAGERE',
    locality: 'PB Road',
    address: '150/3A, PB Rd, opposite Reliance Smart Bazar, KB Extension, Davangere, Karnataka 577002',
    mapLink:
      'https://www.google.com/maps/place/Sristar+Gold+Company+-+Davanagere/@14.4715423,75.926418,17z/data=!3m1!4b1!4m6!3m5!1s0x3bba2515fc9279fd:0xce8c17d22e85f3d1!8m2!3d14.4715423!4d75.926418!16s%2Fg%2F11w8xd4g4l?entry=ttu',
    img: branchImages.davanagere,
  },
  {
    name: 'TUMKUR',
    locality: 'Honnavar Hwy',
    address:
      'Honnavar Hwy, opposite Tumkur University College, Venkatesh Rao Colony, Tumakur, Karnataka 572103',
    mapLink:
      'https://www.google.com/maps/place/SriStar+Gold+Company+-+Tumkuru/@13.3365651,77.1223788,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb02dad3794a4a3:0xe8f6c8b327c49449!8m2!3d13.3365651!4d77.1223788!16s%2Fg%2F11z1_wv_lm?entry=ttu',
    img: branchImages.tumkur,
  },
  {
    name: 'MYSURU',
    locality: 'Sunnadakeri 4th cross',
    address:
      'No. 912 Susheel Building, 2nd floor, Sunnadakeri 4th cross, N S Road, Opp Nakshtra Complex, Mysuru, 570024',
    mapLink: 'https://maps.google.com/?cid=2297960209920821429',
    img: branchImages.mysuru,
  },
  {
    name: 'HASSAN',
    locality: 'Kanasu Frames Upside',
    address: 'Kanasu Frames Upside, S J Complex, AVK College Rd, opp. Sanman Residency, Rangoli Halla, Hassan, Karnataka 573201',
    mapLink: 'https://maps.google.com/?cid=8944898489473468386',
    img: branchImages.hassan,
  },
  {
    name: 'VISHAKAPATNAM',
    locality: 'Dwaraka Nagar',
    address:
      'Shop No.16 & 17, Anurathna Complex, D.No. 47-7-28, 4th Lane, Dwaraka Nagar, B.V.K College Road, Vishakapatnam, Andhra Pradesh - 530016',
    mapLink: 'https://maps.google.com/?cid=15637052758369420253',
    img: branchImages.vishakapatnam,
  },
];

function getMapUrl(branch) {
  if (branch.mapLink && branch.mapLink.trim() !== '') {
    return branch.mapLink;
  }
  const fullQuery = `SriStar Silver - ${branch.name}, ${branch.locality ? `${branch.locality}, ` : ''}${branch.address || ''}`.trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullQuery)}`;
}

function getSlidesPerView(width) {
  if (width >= 1024) return 4;
  if (width >= 600) return 2;
  return 1;
}

export default function BranchSlider() {
  const [slidesPerView, setSlidesPerView] = useState(() =>
    typeof window !== 'undefined' ? getSlidesPerView(window.innerWidth) : 4
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, branches.length - slidesPerView);

  useEffect(() => {
    const onResize = () => {
      const next = getSlidesPerView(window.innerWidth);
      setSlidesPerView(next);
      setActiveIndex((prev) => Math.min(prev, Math.max(0, branches.length - next)));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (paused || maxIndex === 0) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused, maxIndex]);

  const goToPrev = () => setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const goToNext = () => setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  return (
    <section
      className="silver-branches-slider"
      aria-label="SriStar Silver Branches"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="silver-branches-slider__header">
          <span className="silver-branches-slider__eyebrow">Our Network</span>
          <h2>Branches</h2>
          <span className="silver-branches-slider__divider" aria-hidden="true" />
        </div>

        <div className="silver-branches-slider__stage">
          <button
            type="button"
            className="silver-branches-slider__nav silver-branches-slider__nav--prev"
            onClick={goToPrev}
            aria-label="Previous branches"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="silver-branches-slider__viewport">
            <div
              className="silver-branches-slider__track"
              style={{
                '--slides-per-view': slidesPerView,
                transform: `translate3d(-${(activeIndex * 100) / slidesPerView}%, 0, 0)`,
              }}
            >
              {branches.map((branch, idx) => {
                const isContain =
                  branch.name === 'DAVANAGERE' ||
                  branch.name === 'MANGALORE' ||
                  branch.name === 'MYSURU';
                return (
                  <div className="silver-branches-slider__slide" key={`${branch.name}-${idx}`}>
                    <article className="silver-branch-card">
                      <div className="silver-branch-card__image">
                        <img
                          src={branch.img}
                          alt={`${branch.name} - ${branch.locality}`}
                          className={isContain ? 'contain-img' : ''}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = showroomFallbackImg;
                          }}
                        />
                      </div>

                      <div className="silver-branch-card__body">
                        <div className="silver-branch-card__emblem">
                          <img src={logoImg} alt="SriStar Silver emblem" />
                        </div>

                        <div className="silver-branch-card__content">
                          <h3>{branch.name}</h3>
                          <h5>{branch.locality}</h5>
                          <div className="silver-branch-card__divider" aria-hidden="true" />
                          <p>{branch.address}</p>
                        </div>

                        <a
                          href={getMapUrl(branch)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="silver-branch-card__btn"
                        >
                          <span>GET DIRECTIONS</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="silver-branches-slider__nav silver-branches-slider__nav--next"
            onClick={goToNext}
            aria-label="Next branches"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="silver-branches-slider__dots" role="tablist" aria-label="Branch slides">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Show branches starting at item ${idx + 1}`}
              className={`silver-branches-slider__dot ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
