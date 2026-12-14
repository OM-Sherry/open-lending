import { ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function PortalLink({ className, showArrow = true }: { className: string; showArrow?: boolean }) {
  const t = useTranslations('portal')
  return (
    <a
      href="https://portal.openlendinggroup.com.au/"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {t('action')}
      {showArrow && <ArrowUpRight size={16} aria-hidden="true" />}
    </a>
  )
}
