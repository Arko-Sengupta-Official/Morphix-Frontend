import { Download, CheckCircle } from 'lucide-react'
import { DownloadResult } from '../Api/Convert'
import styles from '../Styles/ResultPanel.module.css'

const ResultPanel = ({ result, error }) => {
  if (!result && !error) return null

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>Result</h2>

      {error && (
        <div className={styles.error}>
          <strong>Error:</strong>&nbsp;{error}
        </div>
      )}

      {result?.type === 'text' && (
        <>
          <pre className={styles.preview}>{result.content}</pre>
          <div className={styles.actions}>
            <button
              className={styles.downloadBtn}
              onClick={() => {
                const blob = new Blob([result.content], { type: result.mime_type })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = result.filename
                a.click()
                URL.revokeObjectURL(url)
              }}
            >
              <Download size={14} strokeWidth={2.5} />
              Download {result.filename}
            </button>
          </div>
        </>
      )}

      {result?.type === 'binary' && (
        <div className={styles.binaryResult}>
          <div className={styles.readyIcon}>
            <CheckCircle size={20} strokeWidth={2} />
          </div>
          <div className={styles.readyText}>
            <p className={styles.ready}>File ready</p>
            <p className={styles.readySub}>{result.filename}</p>
          </div>
          <button
            className={styles.downloadBtn}
            onClick={() => DownloadResult({ content: result.content, filename: result.filename, mimeType: result.mime_type })}
          >
            <Download size={14} strokeWidth={2.5} />
            Download
          </button>
        </div>
      )}
    </section>
  )
}

export default ResultPanel