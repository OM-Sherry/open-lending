import { ArrowLeft } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { article } from '../posts'
import styles from '../blog.module.css'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { title, summary: description, date, keywords } = article(await params)
  return {
    title, description,
    ...(keywords && { keywords }),
    openGraph: { type: 'article', title, description, publishedTime: date },
    twitter: { title, description },
  }
}

export default async function ArticlePage({ params }: Props) {
  const post = article(await params)
  const t = await getTranslations('blog')
  const back = (
    <Link href="/blog" className={styles.back}>
      <ArrowLeft size={17} aria-hidden="true" /> {t('back')}
    </Link>
  )
  return (
    <article className={styles.article}>
      {back}
      <header>
        <time dateTime={post.date}>{post.displayDate}</time>
        <h1 className="heading-1">{post.title}</h1>
      </header>
      <div className={styles.prose}>{post.body}</div>
      {back}
    </article>
  )
}
