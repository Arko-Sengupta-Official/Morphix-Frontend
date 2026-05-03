const BASE = '/api'

export const FetchConversions = async () => {
  const res = await fetch(`${BASE}/conversions`)
  if (!res.ok) throw new Error('Failed to load conversions')
  return res.json()
}

export const PerformConversion = async ({ conversionType, file, textInput, options }) => {
  const form = new FormData()
  form.append('conversion_type', conversionType)
  if (file) form.append('file', file)
  if (textInput) form.append('text_input', textInput)
  if (options && Object.keys(options).length) form.append('options', JSON.stringify(options))
  const res = await fetch(`${BASE}/convert`, { method: 'POST', body: form })
  const text = await res.text()
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error(`Server returned an invalid response (status ${res.status})`)
  }
  if (!res.ok) throw new Error(data.error || `Server error ${res.status}`)
  return data
}

export const DownloadResult = ({ content, filename, mimeType }) => {
  const bytes = Uint8Array.from(atob(content), c => c.charCodeAt(0))
  const blob = new Blob([bytes], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}