import * as Icons from 'lucide-react'
import styles from '../Styles/ConversionGrid.module.css'

const ConversionGrid = ({ conversions, selected, onSelect }) => (
  <section>
    <h2 className={styles.heading}>Choose a Conversion</h2>
    <div className={styles.grid}>
      {conversions.map(c => {
        const Icon = Icons[c.icon]
        const isActive = selected?.id === c.id
        return (
          <button
            key={c.id}
            className={`${styles.card} ${isActive ? styles.active : ''}`}
            onClick={() => onSelect(c)}
          >
            <div className={styles.iconWrap}>
              {Icon && <Icon size={18} strokeWidth={1.75} className={styles.icon} />}
            </div>
            <span className={styles.label}>{c.label}</span>
            <span className={styles.desc}>{c.description}</span>
          </button>
        )
      })}
    </div>
  </section>
)

export default ConversionGrid