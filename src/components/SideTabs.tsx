import { useTranslation } from 'react-i18next';
import { navigation } from '../data/mediaKit';

interface SideTabsProps {
  activeId: string;
}

export function SideTabs({ activeId }: SideTabsProps) {
  const { t } = useTranslation();

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className="side-tabs" aria-label="Media kit sections">
      {navigation.map((item) => (
        <button
          type="button"
          key={item.id}
          className={`side-tab ${activeId === item.id ? 'is-active' : ''}`}
          onClick={() => goTo(item.id)}
          aria-current={activeId === item.id ? 'page' : undefined}
        >
          <span>{t(item.labelKey)}</span>
        </button>
      ))}
    </nav>
  );
}
