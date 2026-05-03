import { Sparkles } from 'lucide-react'
import styles from '../Styles/Header.module.css'

const Header = () => (
  <header className={styles.header}>
    <div className={styles.inner}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}><Sparkles size={18} strokeWidth={2} /></span>
        <span className={styles.logoText}>Morphix</span>
      </div>
      <p className={styles.tagline}>Transform any file, any format — powered by AI</p>
    </div>
  </header>
)

export default Header