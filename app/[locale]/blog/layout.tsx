import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import styles from './blog.module.css'

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className={styles.main}>{children}</main>
      <Footer />
    </>
  )
}
