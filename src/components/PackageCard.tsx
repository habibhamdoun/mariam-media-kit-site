import { useTranslation } from 'react-i18next';
import type { PackageItem } from '../data/mediaKit';

interface PackageCardProps {
  item: PackageItem;
  extraClassName?: string;
}

export function PackageCard({ item, extraClassName = '' }: PackageCardProps) {
  const { t } = useTranslation();
  const title = item.nameKey === '360°' ? item.nameKey : t(item.nameKey);

  return (
    <article className={`package-card ${extraClassName}`}>
      <header className='package-card__header'>
        <span className='package-number'>{item.number}</span>
        <span className='package-name'>{title}</span>
      </header>

      <ul className='package-features'>
        {item.features.map((feature, index) => (
          <li
            key={`${feature.key}-${index}`}
            className={
              'emphasis' in feature && feature.emphasis ? 'is-emphasis' : ''
            }
          >
            {t(feature.key)}
          </li>
        ))}
      </ul>

      {/* {item.price && (
        <div className='package-price-row'>
          <svg
            className='scribble-arrow'
            viewBox='0 0 78 38'
            aria-hidden='true'
          >
            <path d='M4 24C19 13 38 15 58 19M48 9l14 10-14 9' />
          </svg>
          <span className='package-price'>{item.price}</span>
        </div>
      )} */}
      <div className='package-contact-price'>
        <a href='#contact'>{t('packages.contactForPrice')}</a>
      </div>
    </article>
  );
}
