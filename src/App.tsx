import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageToggle } from './components/LanguageToggle';
import { PackageCard } from './components/PackageCard';
import { SideTabs } from './components/SideTabs';
import {
  analyticsMetrics,
  mediaAssets,
  packageData,
  platformSnapshots,
  socials,
} from './data/mediaKit';

const anchorIds = [
  'about',
  'services',
  'numbers',
  'packages',
  'contact',
] as const;

type PlatformSnapshot = (typeof platformSnapshots)[number];

function PlatformSnapshotCollage({ platform }: { platform: PlatformSnapshot }) {
  const baseImageStyle = {
    position: 'absolute' as const,
    display: 'block',
    maxWidth: 'none',
  };

  /*
   * ============================================================
   * INSTAGRAM
   * ============================================================
   */

  if (platform.id === 'instagram') {
    return (
      <div
        className='analytics-snapshot'
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '826 / 1000',
        }}
      >
        {/* Profile */}
        <img
          src={platform.images.profile}
          alt='Instagram profile'
          style={{
            ...baseImageStyle,
            width: '44%',
            height: '31%',
            right: '3%',
            top: '3%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />

        {/* Overview */}
        <img
          src={platform.images.overview}
          alt='Instagram analytics overview'
          style={{
            ...baseImageStyle,
            width: '48%',
            height: '28%',
            left: '2%',
            top: '26%',
            objectFit: 'contain',
            objectPosition: 'top',
          }}
        />

        {/* Audience */}
        <img
          src={platform.images.audience}
          alt='Instagram audience analytics'
          style={{
            ...baseImageStyle,
            width: '67%',
            height: '42%',
            left: '15%',
            top: '55%',
            objectFit: 'contain',
            objectPosition: 'top',
          }}
        />
      </div>
    );
  }

  /*
   * ============================================================
   * TIKTOK
   * ============================================================
   */

  if (platform.id === 'tiktok') {
    return (
      <div
        className='analytics-snapshot'
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '826 / 1100',
        }}
      >
        {/* Profile */}
        <img
          src={platform.images.profile}
          alt='TikTok profile'
          style={{
            ...baseImageStyle,
            width: '43%',
            height: '31%',
            right: '3%',
            top: '2%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />

        {/* Overview analytics */}
        <img
          src={platform.images.overview}
          alt='TikTok analytics overview'
          style={{
            ...baseImageStyle,
            width: '45%',
            height: '34%',
            left: '2%',
            top: '22%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />

        {/* Gender */}
        <img
          src={platform.images.gender}
          alt='TikTok gender analytics'
          style={{
            ...baseImageStyle,
            width: '44%',
            height: '29%',
            right: '3%',
            top: '35%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />

        {/* Viewer metrics */}
        <img
          src={platform.images.viewers}
          alt='TikTok viewer analytics'
          style={{
            ...baseImageStyle,
            width: '43%',
            height: '30%',
            left: '3%',
            top: '57%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />

        {/* Age */}
        <img
          src={platform.images.age}
          alt='TikTok age analytics'
          style={{
            ...baseImageStyle,
            width: '43%',
            height: '35%',
            right: '3%',
            top: '65%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />
      </div>
    );
  }

  /*
   * ============================================================
   * YOUTUBE
   * ============================================================
   */

  if (platform.id === 'youtube') {
    return (
      <div
        className='analytics-snapshot'
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '826 / 1050',
        }}
      >
        {/* Profile / subscriber count */}
        <img
          src={platform.images.profile}
          alt='YouTube Studio profile'
          style={{
            ...baseImageStyle,
            width: '45%',
            height: '32%',
            left: '27.5%',
            top: '2%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />

        {/* Top content */}
        <img
          src={platform.images.topContent}
          alt='YouTube top content'
          style={{
            ...baseImageStyle,
            width: '47%',
            height: '59%',
            left: '1%',
            top: '37%',
            objectFit: 'contain',
            objectPosition: 'top',
          }}
        />

        {/* Audience */}
        <img
          src={platform.images.audience}
          alt='YouTube audience analytics'
          style={{
            ...baseImageStyle,
            width: '47%',
            height: '59%',
            right: '1%',
            top: '37%',
            objectFit: 'contain',
            objectPosition: 'top',
          }}
        />
      </div>
    );
  }

  return null;
}

function App() {
  const { t, i18n } = useTranslation();
  const [activeId, setActiveId] = useState<string>('about');

  useEffect(() => {
    const language = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';
    document.documentElement.lang = language;
  }, [i18n.resolvedLanguage]);

  useEffect(() => {
    const updateActiveSection = () => {
      const focusLine = window.scrollY + window.innerHeight * 0.42;
      let current: string = 'about';

      for (const id of anchorIds) {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= focusLine) current = id;
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const analyticsSummary = useMemo(() => JSON.stringify(analyticsMetrics), []);

  return (
    <>
      <LanguageToggle />
      <SideTabs activeId={activeId} />

      <main className='site-shell'>
        <section id='about' className='paper-sheet about-sheet scroll-target'>
          <div className='tape-mark tape-mark--left' aria-hidden='true' />

          <div className='about-hero'>
            <div className='about-handwriting' aria-hidden='true'>
              {t('about.handwritten')}
            </div>

            <div className='about-photo-wrap'>
              <img
                className='about-photo'
                src='/assets/about-photo.jpg'
                alt='Mariam Hamdoun'
              />
            </div>
          </div>

          <div className='about-copy'>
            <h1>{t('about.title')}</h1>
            <p>{t('about.paragraph1')}</p>
            <p>{t('about.paragraph2')}</p>
          </div>

          <div id='services' className='services-anchor scroll-target'>
            <div className='adaptable-note'>
              <strong>💡 {t('about.noteTitle')}</strong>
              <span>{t('about.noteText')}</span>
            </div>

            <div className='content-style-block'>
              <div>
                <h2>{t('services.title')}</h2>
                <ul className='content-style-list'>
                  <li>
                    <span>🎭</span>
                    {t('services.humour')}
                  </li>
                  <li>
                    <span>💬</span>
                    {t('services.storytelling')}
                  </li>
                  <li>
                    <span>📱</span>
                    {t('services.lifestyle')}
                  </li>
                  <li>
                    <span>🌍</span>
                    {t('services.abroad')}
                  </li>
                </ul>
              </div>

              <svg
                className='beige-doodle'
                viewBox='0 0 180 120'
                aria-hidden='true'
              >
                <path d='M127 11c-28 13-57 8-60 25-4 21 51 29 62 9 9-16-15-25-39-14-20 9-34 32-17 47 15 13 53 13 79 4M70 99l-33 5 26 16' />
              </svg>
            </div>
          </div>
        </section>

        <div id='numbers' className='scroll-target numbers-anchor' />

        {platformSnapshots.map((platform) => (
          <section
            key={platform.id}
            className={`paper-sheet analytics-sheet analytics-sheet--${platform.id}`}
          >
            <header className='analytics-header'>
              <h2>{t('analytics.title')}</h2>
              <div className='platform-pill'>{platform.name.toUpperCase()}</div>
            </header>

            <a
              href={platform.url}
              target='_blank'
              rel='noreferrer'
              className='analytics-snapshot-link'
              aria-label={t('analytics.openProfile', {
                platform: platform.name,
              })}
            >
              <PlatformSnapshotCollage platform={platform} />
            </a>
          </section>
        ))}

        <span className='sr-only' aria-hidden='true'>
          {analyticsSummary}
        </span>

        <section
          id='packages'
          className='paper-sheet packages-sheet scroll-target'
        >
          <h2 className='display-title'>{t('packages.title')}</h2>

          <div className='packages-grid'>
            <PackageCard item={packageData[0]} />
            <PackageCard item={packageData[1]} />
            <PackageCard item={packageData[2]} />

            <aside className='paid-note'>
              <strong>{t('packages.paidNoteTitle')}</strong>
              <p>{t('packages.paidNote')}</p>
            </aside>

            <PackageCard
              item={packageData[3]}
              extraClassName='package-card--wide-mobile'
            />
            <PackageCard
              item={packageData[4]}
              extraClassName='package-card--wide-mobile'
            />
          </div>
        </section>

        <section
          id='contact'
          className='paper-sheet contact-sheet scroll-target'
        >
          <h2 className='contact-title'>{t('contact.title')}</h2>

          <div className='contact-photo-wrap'>
            <img
              src='/assets/contact-photo.jpg'
              alt='Mariam Hamdoun'
              className='contact-photo'
            />
            <span className='contact-star contact-star--1' aria-hidden='true'>
              ★
            </span>
            <span className='contact-star contact-star--2' aria-hidden='true'>
              ★
            </span>
            <span className='contact-star contact-star--3' aria-hidden='true'>
              ★
            </span>
          </div>

          <div className='contact-links'>
            <a
              href='mailto:Mariam.hamdoun@outlook.com'
              aria-label={t('contact.emailLabel')}
            >
              <span aria-hidden='true'>💌</span>
              <strong>Mariam.hamdoun@outlook.com</strong>
            </a>

            <a href={socials.instagram} target='_blank' rel='noreferrer'>
              Instagram <strong>@mariamhmdoun</strong>
            </a>
            <a href={socials.tiktok} target='_blank' rel='noreferrer'>
              Tiktok <strong>@mariamhmdoun</strong>
            </a>
            <a href={socials.youtube} target='_blank' rel='noreferrer'>
              Youtube <strong>@mariamhmdoun</strong>
            </a>

            <a
              href='tel:+33668079279'
              aria-label={t('contact.phoneLabel')}
              className='phone-link'
            >
              <span aria-hidden='true'>📱</span>
              <strong>+33 6 68 07 92 79</strong>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
