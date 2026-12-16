'use client'

import PortalLink from '@/components/PortalLink'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export default function Footer() {
  const nav = useTranslations('nav')
  const t = useTranslations('footer')

  return (
    <footer>
      <div className="container" style={{ padding: '4rem 2rem 0' }}>
        <div className="footer-grid">
          <div>
            <div className="footer-brand">{t('brand')}</div>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem', maxWidth: 280 }}>
              {t('tagline')}
            </p>
          </div>
          <div>
            <div className="footer-heading">{t('servicesHeading')}</div>
            {[
              [t('ourProcess'), '/#process'],
              [t('homeLoan'), '/services/home-loan'],
              [t('carLoan'), '/services/car-loan'],
              [t('commercialLoan'), '/services/commercial-loan'],
            ].map(([l, h]) => (
              <Link key={h} href={h} className="footer-link">{l}</Link>
            ))}
          </div>
          <div>
            <div className="footer-heading">{t('resourcesHeading')}</div>
            {[
              [t('repaymentCalc'), '/resources/repayment-calculator'],
              [t('stampDutyCalc'), '/resources/stamp-duty-calculator'],
              [t('borrowingCalc'), '/resources/loan-borrowing-calculator'],
            ].map(([l, h]) => (
              <Link key={h} href={h} className="footer-link">{l}</Link>
            ))}
            <PortalLink className="footer-link" arrow="none" />
          </div>
          <div>
            <div className="footer-heading">{t('moreHeading')}</div>
            {[
              [t('aboutUs'), '/about'],
              [t('contactUs'), '/contact'],
              [nav('blog'), '/blog'],
              [t('faq'), '/faq'],
            ].map(([l, h]) => (
              <Link key={h} href={h} className="footer-link">{l}</Link>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span>{t('copyright')}</span>
          <span>{t('creditLicence')}</span>
        </div>
      </div>
    </footer>
  )
}
