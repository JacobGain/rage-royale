import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { cardHeight, cardWidth, drawVictoryCard } from './victory-card'

export function Studio({ input, setInput }: { input: string; setInput: (value: string) => void }) {
  const [fits, setFits] = useState(true)
  const [fontSettled, setFontSettled] = useState(false)
  const [previewAvailable, setPreviewAvailable] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const name = input.trim()

  useEffect(() => {
    let active = true
    // Wait for the bundled face before exporting so the preview and PNG
    // always share the same rendered pixels.
    const loaded = () => { if (active) setFontSettled(true) }
    document.fonts.load('32px "Archivo Black"').then(loaded, loaded)
    return () => { active = false }
  }, [])

  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    setPreviewAvailable(Boolean(ctx))
    if (!ctx || !field.current) return

    const direction = getComputedStyle(field.current).direction === 'rtl' ? 'rtl' : 'ltr'
    setFits(drawVictoryCard(ctx, name, direction))
  }, [input, name, fontSettled])

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const preview = canvas.current
    if (!name || !fits || !fontSettled || !previewAvailable || !preview || saving) return

    setSaving(true)
    setError('')
    try {
      const png = await new Promise<Blob>((resolve, reject) => {
        preview.toBlob((blob) => {
          if (blob) resolve(blob)
          else reject(new Error('PNG encoding failed'))
        }, 'image/png')
      })
      const url = URL.createObjectURL(png)
      const link = document.createElement('a')
      link.href = url
      link.download = 'rage-royale-victory.png'
      document.body.append(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 30000)
    } catch {
      setError('Couldn’t save the PNG. Try again.')
    } finally {
      setSaving(false)
    }
  }

  function reset() {
    setInput('')
    setError('')
    field.current?.focus()
  }

  return (
    <form className="studio" onSubmit={save}>
      <div className="panel name-panel">
        <label htmlFor="rival-name">Rival name</label>
        <input
          id="rival-name"
          ref={field}
          dir="auto"
          type="text"
          value={input}
          autoComplete="off"
          aria-invalid={!fits}
          aria-describedby="name-hint"
          onChange={(event) => {
            setInput(event.target.value)
            setError('')
          }}
        />
        <p id="name-hint" aria-live="polite">
          {fits ? 'Enter a name to save your card.' : 'This name is too wide for the card. Shorten it to enable saving.'}
        </p>
      </div>
      <figure className="workbench studio-preview">
        <canvas
          ref={canvas}
          width={cardWidth}
          height={cardHeight}
          role="img"
          aria-label={'Victory, 3–0. You: three crowns. ' + (fits && name ? name : 'Rival') + ': zero crowns.'}
        />
      </figure>
      <div className="studio-actions">
        <button type="submit" className="bevel gold-button" disabled={!name || !fits || !fontSettled || !previewAvailable || saving}>
          {saving ? 'Saving…' : 'Save PNG'}
        </button>
        <button type="button" className="bevel blue-button" disabled={!input || saving} onClick={reset}>Reset</button>
        <p className="error" role="status">{previewAvailable ? error : 'This browser couldn’t create the card preview.'}</p>
      </div>
    </form>
  )
}
