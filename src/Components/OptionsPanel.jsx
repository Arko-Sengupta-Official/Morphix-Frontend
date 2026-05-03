import styles from '../Styles/OptionsPanel.module.css'

const OptionsPanel = ({ options, values, onChange }) => {
  if (!options || options.length === 0) return null

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>Options</h2>
      <div className={styles.fields}>
        {options.map(opt => (
          <div key={opt.key} className={styles.field}>
            <label className={styles.label}>{opt.label}</label>
            {opt.type === 'select' && (
              <select
                className={styles.select}
                value={values[opt.key] ?? opt.default}
                onChange={e => onChange({ ...values, [opt.key]: e.target.value })}
              >
                {opt.choices.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default OptionsPanel