'use client'

import { usePathname } from '@/i18n/navigation'
import { useLocale } from 'next-intl'
import { Fragment } from 'react'

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
] as const

export default function LanguageSwitcher() {
  const pathname = usePathname()
  const locale = useLocale()

  return (
    <div className="language-switcher">
      {languages.map(({ code, label }, index) => (
        <Fragment key={code}>
          {index > 0 && <span aria-hidden="true">|</span>}
          <a
            href={`/${code}${pathname === '/' ? '' : pathname}`}
            hrefLang={code}
            lang={code}
            aria-current={locale === code ? 'page' : undefined}
            onClick={event => {
              const link = event.currentTarget
              link.search = window.location.search
              link.hash = window.location.hash
            }}
          >
            {label}
          </a>
        </Fragment>
      ))}
    </div>
  )
}
