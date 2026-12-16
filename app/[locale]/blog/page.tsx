import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { articles } from './posts'
import styles from './blog.module.css'

export async function generateMetadata() {
  const t = await getTranslations()
  const title = t('nav.blog')
  const description = t('blog.description')
  return { title, description, openGraph: { title, description }, twitter: { title, description } }
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations()
  return (
    <>
      <header className={styles.banner}>
        <div className="container">
          <h1 className="heading-1">{t('nav.blog')}</h1>
          <p>{t('blog.description')}</p>
        </div>
      </header>
      <div className="container">
        <div className={styles.grid}>
          {articles(locale).map(post => (
            <article key={post.slug} className={styles.card}>
              <div className={styles.cover}>
                <Image src={post.image} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 560px" />
              </div>
              <div className={styles.content}>
                <time dateTime={post.date}>{post.displayDate}</time>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
                <Link className="btn-primary" href={`/blog/${post.slug}`}
                  aria-label={`${t('blog.readMore')} — ${post.title}`}>
                  {t('blog.readMore')} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
