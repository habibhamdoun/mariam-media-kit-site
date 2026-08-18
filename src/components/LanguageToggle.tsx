import { useTranslation } from 'react-i18next';

export function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';

  const setLanguage = (language: 'fr' | 'en') => {
    void i18n.changeLanguage(language);
    document.documentElement.lang = language;
  };

  return (
    <div className="language-toggle" aria-label="Language">
      <button
        type="button"
        className={current === 'fr' ? 'is-active' : ''}
        onClick={() => setLanguage('fr')}
        aria-label={t('language.switchToFrench')}
        aria-pressed={current === 'fr'}
      >
        {t('language.fr')}
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={current === 'en' ? 'is-active' : ''}
        onClick={() => setLanguage('en')}
        aria-label={t('language.switchToEnglish')}
        aria-pressed={current === 'en'}
      >
        {t('language.en')}
      </button>
    </div>
  );
}
