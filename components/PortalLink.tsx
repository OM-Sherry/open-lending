import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'

type PortalLinkProps = {
  className: string
  arrow?: 'right' | 'up-right' | 'none'
}

export default function PortalLink({ className, arrow = 'up-right' }: PortalLinkProps) {
  const t = useTranslations('portal')
  const Arrow = arrow === 'right' ? ArrowRight : ArrowUpRight
  return (
    <a
      href="https://portal.openlendinggroup.com.au/"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {t('action')}
      {arrow !== 'none' && <Arrow size={16} aria-hidden="true" />}
    </a>
  )
}
