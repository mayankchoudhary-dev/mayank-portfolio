import { useTranslation } from 'react-i18next'
import { ChevronDown, Globe } from 'lucide-react'

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'hi', label: 'HI', name: 'Hindi' },
  { code: 'it', label: 'IT', name: 'Italiano' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'la', label: 'LA', name: 'Latina' },
]

export default function LanguageSelector() {
  const { i18n } = useTranslation()

  return (
    <div className="portfolio-language-control">
      <Globe size={16} aria-hidden="true" />

      <select
        aria-label="Website language"
        value={i18n.resolvedLanguage || 'en'}
        onChange={(event) =>
          i18n.changeLanguage(event.target.value)
        }
        className="portfolio-language-input"
      >
        {languages.map((language) => (
          <option
            key={language.code}
            value={language.code}
            title={language.name}
          >
            {language.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={12}
        aria-hidden="true"
        className="portfolio-language-arrow"
      />
    </div>
  )
}
