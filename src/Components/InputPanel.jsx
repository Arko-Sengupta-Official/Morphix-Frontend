import { useRef, useState } from 'react'
import { Paperclip, X } from 'lucide-react'
import styles from '../Styles/InputPanel.module.css'

const InputPanel = ({ conversion, file, onFileChange, textInput, onTextChange }) => {
  const inputRef = useRef()
  const [dragging, setDragging] = useState(false)

  if (!conversion) return null

  const isTextMode = conversion.input_mode === 'text_or_file'
  const accept = conversion.file_types.map(t => `.${t}`).join(',')

  const HandleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) onFileChange(dropped)
  }

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>Input</h2>
      {isTextMode && (
        <textarea
          className={styles.textarea}
          placeholder="Paste or type your text here…"
          value={textInput}
          onChange={e => onTextChange(e.target.value)}
          rows={8}
        />
      )}
      {isTextMode && <p className={styles.divider}>— or upload a .txt file —</p>}
      <div
        className={`${styles.dropzone} ${dragging ? styles.dragging : ''} ${file ? styles.hasFile : ''}`}
        onClick={() => inputRef.current.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={HandleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className={styles.hidden}
          onChange={e => onFileChange(e.target.files[0] || null)}
        />
        {file ? (
          <div className={styles.fileInfo}>
            <Paperclip size={15} strokeWidth={1.75} className={styles.fileIcon} />
            <span className={styles.fileName}>{file.name}</span>
            <button
              className={styles.clearBtn}
              onClick={e => { e.stopPropagation(); onFileChange(null); inputRef.current.value = '' }}
            >
              <X size={14} strokeWidth={2} />
            </button>
          </div>
        ) : (
          <p className={styles.dropText}>
            Drag & drop or <span className={styles.link}>browse</span>
            <br />
            <small>Accepted: {conversion.file_types.join(', ')}</small>
          </p>
        )}
      </div>
    </section>
  )
}

export default InputPanel