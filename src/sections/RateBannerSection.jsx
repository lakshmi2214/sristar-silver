import { Link } from 'react-router-dom';
import rateBannerSilverImg from '../assets/images/rate-banner-silver.jpg';

export default function RateBannerSection() {
  return (
    <section className="reference-rate-banner" aria-label="Calculate your silver price at today's online rate">
      <Link to="/silver-rate" className="reference-rate-banner__link">
        <div className="reference-rate-banner__photo-wrap" aria-hidden="true">
          <img src={rateBannerSilverImg} alt="" loading="lazy" />
        </div>

        <svg
          className="reference-rate-banner__decor"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bannerArcGold" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d9b355" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#f2dc94" stopOpacity="0.95" />
              <stop offset="85%" stopColor="#c79a35" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#c79a35" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="leafGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f4de94" />
              <stop offset="55%" stopColor="#cfa341" />
              <stop offset="100%" stopColor="#9c711c" />
            </linearGradient>
          </defs>

          {/* Sweeping gold arc dividing silk left side and silver showcase */}
          <path
            d="M 945,0 Q 755,165 670,420 L 678,420 Q 765,168 956,0 Z"
            fill="url(#bannerArcGold)"
          />

          {/* Top-left gold botanical sprig */}
          <g opacity="0.9">
            <path d="M -10,125 Q 75,78 195,12" fill="none" stroke="url(#leafGold)" strokeWidth="2.4" />
            <path d="M 38,98 C 32,68 58,46 82,62 C 68,85 52,95 38,98 Z" fill="url(#leafGold)" />
            <path d="M 88,71 C 84,38 112,18 134,34 C 120,58 104,68 88,71 Z" fill="url(#leafGold)" />
            <path d="M 136,44 C 134,16 158,2 178,16 C 164,34 150,42 136,44 Z" fill="url(#leafGold)" />
            <path d="M 65,84 C 88,92 104,114 82,126 C 68,112 64,98 65,84 Z" fill="url(#leafGold)" />
            <path d="M 116,56 C 140,62 156,82 136,96 C 122,82 116,68 116,56 Z" fill="url(#leafGold)" />
          </g>

          {/* Bottom-left gold botanical sprig */}
          <g opacity="0.88">
            <path d="M -8,325 Q 52,368 108,425" fill="none" stroke="url(#leafGold)" strokeWidth="2.2" />
            <path d="M 24,352 C 48,334 72,344 68,366 C 50,368 34,362 24,352 Z" fill="url(#leafGold)" />
            <path d="M 60,382 C 86,368 106,382 98,402 C 80,402 68,394 60,382 Z" fill="url(#leafGold)" />
            <path d="M 36,364 C 24,388 38,408 58,400 C 54,384 46,372 36,364 Z" fill="url(#leafGold)" />
          </g>

          {/* Top-right gold botanical sprig */}
          <g opacity="0.9">
            <path d="M 1450,15 Q 1365,58 1280,104" fill="none" stroke="url(#leafGold)" strokeWidth="2.4" />
            <path d="M 1390,46 C 1384,18 1358,8 1344,28 C 1358,44 1374,50 1390,46 Z" fill="url(#leafGold)" />
            <path d="M 1342,72 C 1336,44 1310,36 1296,56 C 1310,72 1326,76 1342,72 Z" fill="url(#leafGold)" />
            <path d="M 1372,56 C 1396,68 1404,94 1382,102 C 1370,86 1368,70 1372,56 Z" fill="url(#leafGold)" />
            <path d="M 1324,82 C 1346,94 1352,118 1332,126 C 1320,110 1318,96 1324,82 Z" fill="url(#leafGold)" />
          </g>
        </svg>

        <div className="container reference-rate-banner__inner">
          <div className="reference-rate-banner__copy">
            <p className="reference-rate-banner__kicker">CALCULATE YOUR</p>
            <h2 className="reference-rate-banner__title">SILVER PRICE</h2>
            <p className="reference-rate-banner__sub">@ Today’s Online Rate</p>
            <div className="reference-rate-banner__ornament" aria-hidden="true">
              <span />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
              </svg>
              <span />
            </div>
          </div>

          <div className="reference-rate-banner__badge">
            <span>Get Instant</span>
            <strong>Rates</strong>
            <svg width="112" height="14" viewBox="0 0 112 14" fill="none" aria-hidden="true">
              <path d="M4 11C34 3 76 2 108 7" stroke="#c89e3a" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </Link>
    </section>
  );
}
