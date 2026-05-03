import { useEffect, useState } from 'react'
import { FetchConversions, PerformConversion } from './Api/Convert'

import styles from './Styles/App.module.css'
import Header from './Components/Header'
import InputPanel from './Components/InputPanel'
import ResultPanel from './Components/ResultPanel'
import OptionsPanel from './Components/OptionsPanel'
import ConversionGrid from './Components/ConversionGrid'

const App = () => {
  const [conversions, setConversions] = useState([])
  const [selected, setSelected] = useState(null)
  const [file, setFile] = useState(null)
  const [textInput, setTextInput] = useState('')
  const [optionValues, setOptionValues] = useState({})
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    FetchConversions()
      .then(setConversions)
      .catch(() => setError('Could not reach the backend. Is the FastAPI server running?'))
  }, [])

  const HandleSelect = (conversion) => {
    setSelected(conversion)
    setFile(null)
    setTextInput('')
    setResult(null)
    setError(null)
    const defaults = {}
    conversion.options.forEach(o => { defaults[o.key] = o.default })
    setOptionValues(defaults)
  }

  const HandleConvert = async () => {
    if (!selected) return
    const hasInput = file || textInput.trim()
    if (!hasInput) {
      setError('Please provide a file or enter some text.')
      return
    }
    setLoading(true)
    setResult(null)
    setError(null)
    try {
      const data = await PerformConversion({
        conversionType: selected.id,
        file,
        textInput: textInput.trim() || null,
        options: optionValues,
      })
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const canConvert = selected && (file || textInput.trim())

  return (
    <>
      <Header />
      <main className={styles.main}>
        <ConversionGrid conversions={conversions} selected={selected} onSelect={HandleSelect} />
        {selected && (
          <>
            <InputPanel
              key={selected.id}
              conversion={selected}
              file={file}
              onFileChange={setFile}
              textInput={textInput}
              onTextChange={setTextInput}
            />
            <OptionsPanel
              options={selected.options}
              values={optionValues}
              onChange={setOptionValues}
            />
            <div className={styles.actions}>
              <button
                className={styles.convertBtn}
                onClick={HandleConvert}
                disabled={!canConvert || loading}
              >
                {loading ? <span className={styles.spinner} /> : null}
                {loading ? 'Converting…' : `Convert — ${selected.label}`}
              </button>
            </div>
          </>
        )}
        <ResultPanel result={result} error={error} />
      </main>
    </>
  )
}

export default App